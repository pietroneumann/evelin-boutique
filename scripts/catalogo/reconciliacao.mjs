import assert from 'node:assert/strict'
import {digest, normalize, productId, productSlug, regularPrice, applyBatches} from './model.mjs'
import {explicitType, locateKnownFrontier, materialSignature} from './fronteira.mjs'
import {reconcileSourceIdentities} from './correspondencia-global.mjs'
import {buildQuarantine,quarantined} from './quarentena.mjs'

const normalizedName = value => normalize(value).replace(/\s+/gu, '')
const validHash = value => typeof value === 'string' && /^[a-f0-9]{64}$/iu.test(value)
const unique = values => [...new Set(values)]
const imageHash = item => item.imageSha256 || item.imageFingerprint || item.imageMetadata?.sha256 || null
const code = value => typeof value === 'string' && value.trim() ? value.trim().toUpperCase() : null
const archived = record => Boolean(record.archivedAt && !record.restoredAt || record.status === 'archived')
const safeArray = value => Array.isArray(value) ? value : []
const grade = value => Array.isArray(value) ? [...value].map(normalize).sort() : null
const equal = (first, second) => first !== null && second !== null && JSON.stringify(first) === JSON.stringify(second)
const description = value => typeof value === 'string' && value.trim() ? normalize(value) : null

function nearName(first, second) {
    const a = normalizedName(first), b = normalizedName(second)
    if(a === b) return true
    if(Math.min(a.length, b.length) < 8 || Math.abs(a.length-b.length) > 2) return false
    let row = Array.from({length:b.length+1},(_,index)=>index)
    for(let i=1;i<=a.length;i++) {
        const next=[i]
        for(let j=1;j<=b.length;j++) next.push(Math.min(next[j-1]+1,row[j]+1,row[j-1]+Number(a[i-1]!==b[j-1])))
        row=next
    }
    return row[b.length] <= 2
}

function snapshots(record, product) {
    return product || record.snapshot || record.publicProduct || record.archivedProduct || {nome:record.nome,categoria:record.categoria,codigoFornecedor:record.evidence?.codigoFornecedor}
}

function sourceHashes(record) {
    const evidence=record.evidence || {}
    const occurrences=safeArray(evidence.occurrences).filter(item=>item.role!=='rejected' && item.role!=='other-variant')
    const declared=safeArray(evidence.occurrences).length>0
    const allowed=new Set(occurrences.map(item=>item.imageSha256 || item.sha256).filter(validHash))
    return unique([
        ...safeArray(evidence.sourceImageFingerprints).map(item=>item.sha256 || item.imageSha256).filter(hash=>!declared || allowed.has(hash)),
        ...occurrences.map(item=>item.imageSha256 || item.sha256),
        evidence.sourceImageSha256,evidence.originalImageSha256,
    ].filter(validHash))
}

function allHashes(record) {
    const evidence=record.evidence || {}
    const occurrenceBindings=safeArray(evidence.occurrences).filter(item=>item.role!=='rejected' && item.role!=='other-variant')
    // Uma decisão explícita por ocorrência substitui a antiga lista agregada de fotos.
    const alternative=occurrenceBindings.length ? occurrenceBindings.map(item=>item.imageSha256 || item.sha256) : safeArray(evidence.imageSha256Alternatives)
    return unique([evidence.imageSha256,...sourceHashes(record),...alternative].filter(validHash))
}

function evidenceFor(item, record, product, multipleCodePhotos=false) {
    const previous=snapshots(record,product)
    const itemType=explicitType(item.nome), knownType=explicitType(previous.nome || record.nome)
    if(!itemType || itemType!==knownType) return null
    const itemCode=code(item.codigoFornecedor), knownCode=code(previous.codigoFornecedor || record.evidence?.codigoFornecedor)
    const categoryConflict=item.categoria!==previous.categoria
    const referenceConflict=Boolean(itemCode && knownCode && itemCode!==knownCode)
    const sameName=normalizedName(item.nome)===normalizedName(previous.nome || record.nome)
    const closeName=nearName(item.nome,previous.nome || record.nome)
    const matchingCode=Boolean(itemCode && knownCode && itemCode===knownCode)
    const matchingHash=validHash(imageHash(item)) && allHashes(record).includes(imageHash(item))
    const binding=safeArray(record.evidence?.occurrences).find(binding=>binding.sourceKey===item.sourceKey && (binding.imageSha256 || binding.sha256)===imageHash(item) && binding.role!=='rejected' && binding.role!=='other-variant')
    const strong=[]
    if(!categoryConflict&&!referenceConflict) {
        if(matchingCode && closeName && !(multipleCodePhotos&&!matchingHash)) strong.push('referencia-oficial-e-tipo-nome')
        if(matchingHash && sameName) strong.push('imagem-confirmada-e-tipo-nome')
        if(binding && sameName) strong.push('ocorrencia-e-imagem-vinculadas')
    }
    const supporting=[]
    if(sameName) supporting.push('tipo-e-nome')
    if(equal(grade(item.tamanhos),grade(previous.tamanhos))) supporting.push('tamanhos')
    if(equal(description(item.descricao),description(previous.descricao))) supporting.push('descricao')
    if(equal(regularPrice(item.supplierPriceCents),Number.isFinite(previous.precoRegular)?previous.precoRegular:null)) supporting.push('preco-publico')
    if(safeArray(record.evidence?.sourceKeys).includes(item.sourceKey)) supporting.push('bloco-historico')
    return {strong,supporting,sameName,closeName,matchingCode,matchingHash,categoryConflict,referenceConflict,plausible:sameName || closeName || matchingCode || matchingHash}
}

function publicRecord(record,product,products) {
    const value=snapshots(record,product)
    return {id:record.id,nome:value.nome || record.nome,categoria:value.categoria || null,
        slug:record.publicSlug || record.slug || value.slug || (product ? productSlug(product,products) : null),
        codigoFornecedor:value.codigoFornecedor || record.evidence?.codigoFornecedor || null,
        batchIds:[...safeArray(record.batchIds)],lastSeenAt:record.lastSeenAt || null,archived:archived(record)}
}

function sourceRow(item,index) {
    return {position:index+1,sourceKey:item.sourceKey || null,nome:item.nome,categoria:item.categoria,
        codigoFornecedor:item.codigoFornecedor ?? null,tamanhos:item.tamanhos ?? null,cores:item.cores ?? null,
        precoRegular:regularPrice(item.supplierPriceCents),descricao:item.descricao ?? null,
        imageSha256:validHash(imageHash(item))?imageHash(item):null,sharedImage:item.sharedImage===true}
}

function readingProof(parsed,proof,index,quarantine) {
    const metadata=proof || {}
    const comparison=metadata.comparison || {}
    return {id:metadata.id || metadata.readId || null,index,
        startedAt:metadata.startedAt || metadata.started?.utc || null,
        completedAt:metadata.completedAt || metadata.completed?.utc || null,
        httpChromeConsistent:metadata.httpChromeConsistent===true || metadata.httpDomConsistent===true || (comparison.materialDifferences===0 && comparison.httpCount===comparison.chromeCount && comparison.visibleCount===parsed.items.length),
        complete:metadata.complete===true && safeArray(parsed.errors).length===0,
        imagesComplete:(metadata.imagesComplete===true || metadata.fingerprintsComplete===true) && parsed.items.every(item=>validHash(imageHash(item))||quarantine.active&&!quarantine.fatalReasons.length&&quarantined(quarantine,item)),
        sourceCount:parsed.items.length,
        materialSignature:materialSignature(parsed),
        imageSignature:digest(JSON.stringify(parsed.items.map(item=>[item.sourceKey,imageHash(item)]))),
    }
}

export function archivePolicy(products,history) {
    const percentageCap=0.01
    const percentageLimit=Math.max(1,Math.floor(products.length*percentageCap))
    const confirmed=safeArray(history.reconciliation?.archiveEvents).filter(event=>event.confirmed===true || event.acceptedManually===true)
    const counts=confirmed.map(event=>safeArray(event.productIds).length || event.count).filter(value=>Number.isSafeInteger(value)&&value>0)
    const historicalMaximum=counts.length?Math.max(...counts):0
    const explicit=history.reconciliation?.archivePolicy?.maxAutomaticArchiveCount
    const initialBudget=1
    const base=Number.isSafeInteger(explicit)&&explicit>0?explicit:historicalMaximum || initialBudget
    return {percentageCap,percentageLimit,historicalMaximum,initialBudget,limit:Math.min(base,percentageLimit),
        reason:historicalMaximum?'Orçamento derivado do maior evento de retirada confirmado, limitado a 1% do catálogo público.':'Sem retiradas históricas confirmadas: orçamento inicial de uma peça, limitado a 1% do catálogo público; ampliar exige revisão humana.'}
}

function assessSource({history,first,second,firstRead,secondRead,products}) {
    const quarantine=buildQuarantine({products,history,first,second})
    const readings=[readingProof(first,firstRead,1,quarantine),readingProof(second,secondRead,2,quarantine)]
    const reasons=[]
    if(!readings.every(read=>read.id) || readings[0].id===readings[1].id) reasons.push('leituras-independentes-nao-comprovadas')
    if(!readings.every(read=>typeof read.startedAt==='string'&&Number.isFinite(Date.parse(read.startedAt))&&typeof read.completedAt==='string'&&Number.isFinite(Date.parse(read.completedAt)))) reasons.push('horarios-das-leituras-nao-comprovados')
    if(!readings.every(read=>read.complete)) reasons.push('fonte-parcial-ou-parsing-incompleto')
    if(!readings.every(read=>read.httpChromeConsistent)) reasons.push('http-dom-nao-concordam')
    if(!readings.every(read=>read.imagesComplete)) reasons.push('fingerprints-da-fonte-incompletos')
    const stable=readings[0].materialSignature===readings[1].materialSignature && readings[0].imageSignature===readings[1].imageSignature
    if(!stable) reasons.push('fonte-instavel-entre-leituras')
    const baseline=history.source?.validation?.recognizedProducts
    const largestBatch=Math.max(0,...safeArray(history.batches).filter(batch=>!batch.legacy).map(batch=>safeArray(batch.productIds).length))
    const growth=history.baseline?.maxObservedImportSize
    const expectedRange={minimum:Number.isSafeInteger(baseline)?Math.max(1,baseline-largestBatch):null,maximum:Number.isSafeInteger(baseline)&&Number.isSafeInteger(growth)?baseline+growth:null,baseline:baseline??null,largestConfirmedBatch:largestBatch}
    if(!expectedRange.minimum || !expectedRange.maximum || readings.some(read=>read.sourceCount<expectedRange.minimum || read.sourceCount>expectedRange.maximum)) reasons.push('quantidade-da-fonte-fora-do-intervalo-historico')
    for(const parsed of [first,second]) {
        const stats=parsed.stats || {}
        const missing=Math.max(0,(stats.productsWithoutImages||0)-parsed.items.filter(item=>!item.imageUrl&&quarantined(quarantine,item)).length)
        if((stats.candidateCount!==undefined&&stats.candidateCount!==parsed.items.length) || (stats.orphanPriceLines || 0)>0 || missing>0 || (history.source?.validation?.structuralFormat && stats.structuralFormat!==history.source.validation.structuralFormat)) reasons.push('estrutura-da-fonte-incompleta')
        if(parsed.items.some(item=>!quarantined(quarantine,item)&&safeArray(item.reviewReasons).some(reason=>/NAME|TYPE|IMAGE|REFERENCE|STRUCTURE|SOURCE/iu.test(reason)))) reasons.push('identidade-critica-ambigua-na-fonte')
    }
    const anchors=[]
    for(const parsed of [first,second]) {
        try {const found=locateKnownFrontier(parsed,history.source);anchors.push({recognized:true,anchorUsed:found.anchorUsed,frontier:found.startIndex,score:found.score,confidence:found.confidence})}
        catch(error){anchors.push({recognized:false,message:error.message})}
    }
    if(!anchors.every(anchor=>anchor.recognized)) reasons.push('ancora-nao-reconhecida')
    else if(anchors[0].anchorUsed!==anchors[1].anchorUsed || anchors[0].frontier!==anchors[1].frontier) reasons.push('fronteiras-divergentes')
    for(const found of anchors.filter(anchor=>anchor.recognized)){
        const anchor=[history.source.frontier,...safeArray(history.source.fallbackFrontiers)].find(anchor=>anchor?.batchId===found.anchorUsed)
        if(anchor?.entries.some(entry=>quarantine.productIds.includes(entry.productId)||safeArray(entry.sourceKeys).some(key=>quarantine.sourceKeys.includes(key))))reasons.push('quarentena-intersecta-ancora-utilizada')
    }
    reasons.push(...quarantine.fatalReasons)
    return {readings,stable,expectedRange,anchors,reasons:unique(reasons),policy:archivePolicy(products,history),quarantine,
        status:reasons.length?'blocked':quarantine.status,destructiveOperationsAllowed:!quarantine.active&&reasons.length===0}
}

/** Reconciliação conservadora: nenhuma decisão visual é inferida pela cor ou pelo nome. */
export function reconcileCatalog({products,history,first,second,firstRead,secondRead,now=new Date(),allowArchive=false,allowRestore=false}) {
    assert.ok(Array.isArray(products)&&Array.isArray(history.products),'Catálogo/histórico inválidos.')
    assert.ok(first&&second&&Array.isArray(first.items)&&Array.isArray(second.items),'São necessárias duas leituras da fonte.')
    assert.ok(now instanceof Date&&Number.isFinite(now.getTime()))
    const byId=new Map(products.map(product=>[productId(product,products),product]))
    const records=history.products
    const safety=assessSource({products,history,first,second,firstRead,secondRead})
    if(history.sourceIdentities?.version===1)return reconcileSourceIdentities({products,history,first,second,firstRead,secondRead,safety,now,allowArchive,allowRestore})
    const matches=parsed=>parsed.items.map((item,index)=>{
        if(quarantined(safety.quarantine,item))return {item,index,strong:[],plausible:[]}
        const sameCodePhotos=code(item.codigoFornecedor)?parsed.items.filter(other=>code(other.codigoFornecedor)===code(item.codigoFornecedor)&&other.categoria===item.categoria&&normalizedName(other.nome)===normalizedName(item.nome)):[]
        const multipleCodePhotos=new Set(sameCodePhotos.map(other=>imageHash(other)||other.sourceKey)).size>1
        const candidates=records.map(record=>({record,product:byId.get(record.id),evidence:evidenceFor(item,record,byId.get(record.id),multipleCodePhotos)})).filter(entry=>entry.evidence)
        return {item,index,strong:candidates.filter(entry=>entry.evidence.strong.length),plausible:candidates.filter(entry=>entry.evidence.plausible)}
    })
    const [firstMatches,secondMatches]=[matches(first),matches(second)]
    const present=[],absentPublic=[],archiveCandidates=[],restoreCandidates=[],ambiguous=[],missingSource=[]
    const sourceRows=secondMatches.map(match=>({...sourceRow(match.item,match.index),status:'ambíguo',productIds:[]}))
    const publicRows=[]
    const uniqueMatch=(match,id)=>match.strong.length===1 && match.strong[0].record.id===id
    for(const record of records) {
        const product=byId.get(record.id)
        const known=publicRecord(record,product,products)
        if(safety.quarantine.productIds.includes(record.id)){
            const row={...known,scope:'public',threeState:'AMBIGUO',status:'ambíguo',reason:'AMBIGUIDADE_QUARENTENADA',positions:[]}
            ambiguous.push(row);if(product)publicRows.push(row);continue
        }
        const foundFirst=firstMatches.filter(match=>uniqueMatch(match,record.id))
        const foundSecond=secondMatches.filter(match=>uniqueMatch(match,record.id))
        const belongsToDifferentKnownIdentity=match=>{
            if(match.strong.length!==1 || match.strong[0].record.id===record.id) return false
            const other=match.strong[0]
            const actualCode=code(match.item.codigoFornecedor),ownCode=code(snapshots(record,product).codigoFornecedor || record.evidence?.codigoFornecedor)
            if(actualCode&&ownCode&&actualCode!==ownCode&&other.evidence.matchingCode)return true
            return validHash(imageHash(match.item)) && sourceHashes(record).length>0 && sourceHashes(other.record).includes(imageHash(match.item)) && !allHashes(record).includes(imageHash(match.item))
        }
        const plausibleFirst=firstMatches.filter(match=>!belongsToDifferentKnownIdentity(match)&&match.plausible.some(entry=>entry.record.id===record.id))
        const plausibleSecond=secondMatches.filter(match=>!belongsToDifferentKnownIdentity(match)&&match.plausible.some(entry=>entry.record.id===record.id))
        if(foundFirst.length&&foundSecond.length) {
            const value={...known,positions:foundSecond.map(match=>match.index+1),sourceKeys:foundSecond.map(match=>match.item.sourceKey),evidence:unique(foundSecond.flatMap(match=>match.strong[0].evidence.strong)),readings:safety.readings.map(read=>read.id)}
            if(known.archived) restoreCandidates.push({...value,status:'restaurável',reason:'identidade-historica-confirmada-nas-duas-leituras'})
            else {present.push({...value,status:'correto'});publicRows.push({...value,status:'correto'})}
            for(const match of foundSecond){sourceRows[match.index].status=known.archived?'restaurável':'correto';sourceRows[match.index].productIds=[record.id]}
            continue
        }
        if(known.archived) continue
        if(foundFirst.length || foundSecond.length || plausibleFirst.length || plausibleSecond.length) {
            const reason=foundFirst.length!==0 || foundSecond.length!==0?'identidade-nao-confirmada-nas-duas-leituras':'nome-tipo-ou-evidencia-parcial-sem-fingerprint-confirmado'
            const value={...known,scope:'public',status:'ambíguo',reason,positions:plausibleSecond.map(match=>match.index+1),readings:safety.readings.map(read=>read.id)}
            ambiguous.push(value);publicRows.push(value);continue
        }
        const knownSourceIdentity=sourceHashes(record).length>0 || Boolean(code(snapshots(record,product).codigoFornecedor || record.evidence?.codigoFornecedor))
        if(!knownSourceIdentity) {
            const value={...known,scope:'public',status:'ambíguo',reason:'historico-sem-identidade-da-fonte-suficiente',positions:[],readings:safety.readings.map(read=>read.id)}
            ambiguous.push(value);publicRows.push(value);continue
        }
        const searched={reference:Boolean(known.codigoFornecedor),typeName:true,sourceFingerprints:sourceHashes(record).length,publicImageFingerprint:validHash(record.evidence?.imageSha256),historicalSourceKeys:safeArray(record.evidence?.sourceKeys).length,descriptionAvailable:Boolean(description(snapshots(record,product).descricao)),sizesAvailable:Array.isArray(snapshots(record,product).tamanhos)}
        const value={...known,status:safety.reasons.length||safety.quarantine.active?'ausencia-nao-confirmada':'ausente-na-fonte',confirmed:safety.reasons.length===0&&!safety.quarantine.active,reason:'nenhuma-identidade-confiavel-ou-correspondencia-plausivel-nas-duas-leituras',searchedEvidence:searched,readings:safety.readings,positions:[]}
        absentPublic.push(value);publicRows.push(value)
        if(!safety.reasons.length&&!safety.quarantine.active) archiveCandidates.push({...value,status:'candidato-a-arquivamento'})
    }
    const unresolved=secondMatches.filter(match=>!sourceRows[match.index].productIds.length&&!quarantined(safety.quarantine,match.item))
    const groups=new Map()
    for(const match of unresolved) {
        const item=match.item
        const key=JSON.stringify([explicitType(item.nome),normalizedName(item.nome),code(item.codigoFornecedor),imageHash(item)||item.sourceKey])
        if(!groups.has(key)) groups.set(key,[])
        groups.get(key).push(match)
    }
    for(const group of groups.values()) {
        const match=group[0],item=match.item
        const sameNamePhotos=[...groups.values()].filter(other=>other!==group && other[0].item.categoria===item.categoria && normalizedName(other[0].item.nome)===normalizedName(item.nome))
        const potential=unique(group.flatMap(entry=>entry.plausible.map(candidate=>candidate.record.id)))
        const sameNamesAlreadyPresent=secondMatches.filter(other=>other!==match && normalizedName(other.item.nome)===normalizedName(item.nome) && other.item.categoria===item.categoria && sourceRows[other.index].productIds.length)
        const explicitVariant=item.variantConfirmed===true || Boolean(item.identityKey && history.variantDecisions?.some(decision=>decision.identityKey===item.identityKey && decision.confirmed===true))
        const nonPriceReviews=group.flatMap(entry=>safeArray(entry.item.reviewReasons)).filter(reason=>!['FIELD_UNREADABLE_PRICE','FIELD_CONFLICTING_PRICE','FIELD_INVALID_PRICE'].includes(reason))
        const reasons=[]
        if(group.some(entry=>entry.strong.length>1)) reasons.push('mais-de-um-cadastro-corresponde-a-mesma-ocorrencia')
        if(potential.length&&!explicitVariant) reasons.push('possivel-homonimo-ou-variante-sem-decisao-de-identidade')
        if((sameNamePhotos.length || sameNamesAlreadyPresent.length)&&!explicitVariant) reasons.push('fotografias-diferentes-do-mesmo-nome-exigem-revisao-visual')
        if(!explicitType(item.nome)) reasons.push('tipo-nao-confirmado')
        if(!validHash(imageHash(item))) reasons.push('fingerprint-da-fonte-ausente')
        reasons.push(...nonPriceReviews)
        const row={...sourceRow(item,match.index),scope:'source',positions:group.map(entry=>entry.index+1),sourceKeys:group.map(entry=>entry.item.sourceKey),potentialProductIds:potential,variant:explicitVariant,reason:reasons.length?unique(reasons).join('; '):'nenhum-cadastro-publico-ou-arquivado-correspondente',status:reasons.length?'ambíguo':'faltando'}
        if(reasons.length) ambiguous.push(row)
        else missingSource.push(row)
        for(const entry of group)sourceRows[entry.index].status=row.status
    }
    const archiveBlockedReasons=[...safety.reasons]
    if(safety.quarantine.active)archiveBlockedReasons.push('ambiguidade-critica-quarentenada')
    if(absentPublic.length>safety.policy.limit) archiveBlockedReasons.push('retirada-em-massa-acima-do-orcamento-historico')
    const safeToMutate=archiveBlockedReasons.length===0
    for(const candidate of archiveCandidates)candidate.eligibleForArchive=safeToMutate
    const homonyms=[]
    const byName=new Map()
    for(const item of present){const name=JSON.stringify([item.categoria,normalizedName(item.nome)]);if(!byName.has(name))byName.set(name,[]);byName.get(name).push(item)}
    for(const entries of byName.values())if(entries.length>1)homonyms.push({nome:entries[0].nome,categoria:entries[0].categoria,productIds:entries.map(entry=>entry.id),status:'homonimos-ou-variantes-preservados'})
    return {version:1,generatedAt:now.toISOString(),allowArchive:allowArchive===true,allowRestore:allowRestore===true,
        present,missingSource,absentPublic,ambiguous,restoreCandidates,archiveCandidates,proposedArchiveCandidates:absentPublic.map(row=>({...row,status:safety.reasons.length?'proposta-nao-elegivel':'candidato-a-arquivamento'})),sourceRows,publicRows,homonyms,
        archiveBlockedReasons:unique(archiveBlockedReasons),
        safety:{...safety,safeToArchive:safeToMutate,safeToRestore:safeToMutate,massRemovalBlocked:absentPublic.length>safety.policy.limit},
        counts:{publicBefore:products.length,sourceOccurrences:first.items.length,sourceOccurrencesSecond:second.items.length,present:present.length,missingSource:missingSource.length,
            missingVariants:missingSource.filter(row=>row.variant).length,absentPublic:absentPublic.length,archiveCandidates:archiveCandidates.length,proposedArchiveCandidates:absentPublic.length,restoreCandidates:restoreCandidates.length,
            ambiguous:ambiguous.length,sourceAmbiguous:ambiguous.filter(row=>row.scope==='source').length,publicAmbiguous:ambiguous.filter(row=>row.scope==='public').length,archived:0,restored:0},
        planned:{archives:allowArchive&&safeToMutate?archiveCandidates.map(row=>row.id):[],restorations:allowRestore&&safeToMutate?restoreCandidates.map(row=>row.id):[]}}
}

/** Aplica um plano já validado em memória; arquivos/imagens não são removidos. */
export function applyReconciliation({products,history,reconciliation,now=new Date(),archive=false,restore=false}) {
    assert.ok(now instanceof Date&&Number.isFinite(now.getTime()))
    if(!archive&&!restore)return {products,history,archived:[],restored:[],changed:false}
    if(archive){assert.equal(reconciliation.allowArchive,true,'Arquivamento não autorizado nesta execução.');assert.equal(reconciliation.safety.safeToArchive,true,'Reconciliação insegura; nenhuma alteração permitida.')}
    if(archive&&history.sourceIdentities)assert.equal(history.reconciliation?.automaticArchivingEnabled,true,'Arquivamento automático desabilitado no histórico.')
    if(restore){assert.equal(reconciliation.allowRestore,true,'Restauração não autorizada nesta execução.');assert.equal(reconciliation.safety.safeToRestore,true,'Reconciliação insegura; nenhuma alteração permitida.')}
    const archiveIds=archive?reconciliation.archiveCandidates.map(row=>row.id):[]
    const restoreIds=restore?reconciliation.restoreCandidates.map(row=>row.id):[]
    if(!archiveIds.length&&!restoreIds.length)return {products,history,archived:[],restored:[],changed:false}
    const nextHistory=structuredClone(history),byId=new Map(products.map(product=>[productId(product,products),product]))
    let nextProducts=products.filter(product=>!archiveIds.includes(productId(product,products))).map(product=>({...product}))
    const when=now.toISOString(),archivedRows=[],restoredRows=[]
    for(const id of archiveIds) {
        const record=nextHistory.products.find(record=>record.id===id),product=byId.get(id)
        assert.ok(record&&product,'Produto candidato não corresponde ao estado atual.')
        const row=reconciliation.archiveCandidates.find(row=>row.id===id)
        record.snapshot=structuredClone({...product,identityKey:id,slug:row.slug || productSlug(product,products)})
        record.publicSlug=record.snapshot.slug;record.archivedAt=when;record.archiveReason='ausente-na-fonte';record.status='archived';delete record.restoredAt
        record.archiveEvidence={lastSeenAt:record.lastSeenAt || null,searchedEvidence:row.searchedEvidence,readings:row.readings,reason:row.reason,archivedAt:when,sourceSafety:{anchors:structuredClone(reconciliation.safety.anchors),expectedRange:structuredClone(reconciliation.safety.expectedRange),stable:reconciliation.safety.stable}}
        record.archiveEvents=[...safeArray(record.archiveEvents),{at:when,reason:record.archiveReason}]
        archivedRows.push({id,nome:product.nome,slug:record.publicSlug})
    }
    for(const id of restoreIds) {
        const record=nextHistory.products.find(record=>record.id===id)
        assert.ok(record&&archived(record)&&record.snapshot,'Restauração sem snapshot histórico completo.')
        assert.ok(!nextProducts.some(product=>productId(product,nextProducts)===id),'Produto já está público.')
        const product=structuredClone({...record.snapshot,identityKey:id,slug:record.publicSlug || record.snapshot.slug})
        assert.equal(product.identityKey,id)
        nextProducts.push(product)
        record.status='active';record.archivedAt=null;record.restoredAt=when
        record.restoreEvents=[...safeArray(record.restoreEvents),{at:when,reason:'identidade-historica-reencontrada'}]
        restoredRows.push({id,nome:product.nome,slug:product.slug})
    }
    nextHistory.reconciliation={...nextHistory.reconciliation,archiveEvents:[...safeArray(nextHistory.reconciliation?.archiveEvents),...(archivedRows.length?[{at:when,confirmed:true,productIds:archivedRows.map(row=>row.id),readings:reconciliation.safety.readings}]:[])]}
    nextProducts=applyBatches(nextProducts,nextHistory)
    if(nextHistory.sourceIdentities){
        const map=structuredClone(reconciliation.projectedIdentityMap||nextHistory.sourceIdentities)
        const all=[...map.identities,...safeArray(map.archivedIdentities)]
        const active=new Set(nextProducts.map(product=>productId(product,nextProducts)))
        map.identities=all.filter(identity=>active.has(identity.id))
        map.archivedIdentities=all.filter(identity=>!active.has(identity.id))
        nextHistory.sourceIdentities=map
    }
    return {products:nextProducts,history:nextHistory,archived:archivedRows,restored:restoredRows,changed:true}
}

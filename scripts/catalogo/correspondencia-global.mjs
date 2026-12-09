import assert from 'node:assert/strict'
import {digest,normalize,productId,productSlug,regularPrice} from './model.mjs'
import {explicitType} from './fronteira.mjs'
import {compareVisual,sameDecodedImage} from './impressao-visual.mjs'
import {quarantined} from './quarentena.mjs'

const list=value=>Array.isArray(value)?value:[]
const unique=values=>[...new Set(values)]
const name=value=>normalize(value).replace(/[^a-z0-9]/gu,'')
const text=value=>typeof value==='string'?normalize(value).replace(/[^a-z0-9]+/gu,' ').trim():''
const hash=value=>typeof value==='string'&&/^[a-f0-9]{64}$/iu.test(value)
const image=item=>hash(item.imageSha256)?item.imageSha256:null
const reference=value=>typeof value==='string'&&value.trim()?value.trim().toUpperCase():null
const sizes=value=>Array.isArray(value)&&value.length?JSON.stringify(unique(value.map(normalize)).sort()):null
const isArchived=record=>Boolean(record.archivedAt)
const identityLevel=identity=>identity?.sourceIdentityStatus || identity?.confidence || 'legacy-unresolved'
const knownImages=identity=>unique(list(identity?.sourceImages).map(item=>item.sha256).filter(hash))

function nearby(first,second) {
    const a=name(first),b=name(second)
    if(a===b)return true
    if(Math.min(a.length,b.length)<8||Math.abs(a.length-b.length)>2)return false
    let row=Array.from({length:b.length+1},(_,index)=>index)
    for(let i=1;i<=a.length;i++){
        const next=[i]
        for(let j=1;j<=b.length;j++)next.push(Math.min(next[j-1]+1,row[j]+1,row[j-1]+Number(a[i-1]!==b[j-1])))
        row=next
    }
    return row[b.length]<=2
}

function sourceGroups(parsed) {
    const groups=new Map()
    for(const [index,item] of parsed.items.entries()){
        const key=JSON.stringify([explicitType(item.nome),name(item.nome),reference(item.codigoFornecedor),image(item)||item.sourceKey])
        if(!groups.has(key))groups.set(key,{id:'fonte:'+digest(key).slice(0,24),items:[],positions:[],item})
        const group=groups.get(key);group.items.push(item);group.positions.push((item.sourceOrder??index)+1)
    }
    return [...groups.values()].map(group=>({...group,metadataConflict:new Set(group.items.map(item=>JSON.stringify([item.categoria,sizes(item.tamanhos),text(item.descricao),item.cores??null]))).size>1}))
}

function candidate(group,identity,product) {
    const item=group.item
    if(explicitType(item.nome)!==identity.type||item.categoria!==identity.category)return null
    const sameName=list(identity.normalizedNames).some(alias=>name(alias)===name(item.nome))||name(identity.publicName)===name(item.nome)
    const closeName=sameName||nearby(item.nome,identity.publicName)
    const refs=list(identity.references).map(reference),actualRef=reference(item.codigoFornecedor)
    const sameReference=Boolean(actualRef&&refs.includes(actualRef))
    const referenceConflict=Boolean(actualRef&&refs.length&&!sameReference)
    const sourceHash=Boolean(image(item)&&knownImages(identity).includes(image(item)))
    const publicHash=Boolean(image(item)&&list(identity.publicImageHashes).includes(image(item)))
    const binding=list(identity.occurrenceBindings).some(binding=>binding.sourceKey===item.sourceKey&&binding.imageSha256===image(item)&&!['rejected','other-variant'].includes(binding.role))
    const sameSizes=Boolean(sizes(item.tamanhos)&&list(identity.sizes).some(value=>sizes(value)===sizes(item.tamanhos)))
    const sameDescription=Boolean(text(item.descricao)&&list(identity.descriptions).some(value=>text(value.text)===text(item.descricao)))
    const visualProofs=item.imageVisual?[...list(identity.sourceImages),...list(identity.publicImageFeatures)].filter(value=>value.visual).flatMap(value=>{
        const metrics=compareVisual(value.visual,item.imageVisual)
        return sameDecodedImage(value.visual,item.imageVisual)?[{sha256:value.sha256,decodedPixelSha256:item.imageVisual.decodedPixelSha256,metrics}]:[]
    }):[]
    // A grade é só diagnóstica. A prova exige TODOS os pixels RGB e dimensões iguais.
    const identicalPhotograph=visualProofs.length>0&&(sameSizes||sameDescription||sameReference)
    const shared=item.sharedImage===true
    const evidence=[]
    if(sameReference)evidence.push({kind:'referencia-oficial',strength:'forte',points:80})
    if(sourceHash)evidence.push({kind:'imagem-fonte-conhecida',strength:'forte',points:100})
    if(publicHash)evidence.push({kind:'imagem-publica-identica-na-fonte',strength:'forte',points:90})
    if(binding)evidence.push({kind:'ocorrencia-e-imagem-confirmadas',strength:'forte',points:110})
    if(identicalPhotograph)evidence.push({kind:'fotografia-normalizada-exatamente-igual-e-metadados',strength:'forte',points:95,proofs:visualProofs})
    if(sameName)evidence.push({kind:'tipo-e-nome',strength:'medio',points:20})
    if(sameSizes)evidence.push({kind:'tamanhos',strength:'medio',points:10})
    if(sameDescription)evidence.push({kind:'descricao-essencial',strength:'medio',points:15})
    const plausible=closeName||sameReference||sourceHash||publicHash||binding||identicalPhotograph
    if(!plausible)return null
    const knownPhoto=sourceHash||publicHash||binding||identicalPhotograph
    // Uma foto nova pode ser aceita pelo conjunto de referência e metadados, não pelo título.
    const referenceWithMetadata=sameReference&&sameName&&sameSizes&&sameDescription
    const eligible=!group.metadataConflict&&!referenceConflict&&sameName&&(knownPhoto||referenceWithMetadata)
    return {id:identity.id,groupId:group.id,eligible,tier:knownPhoto?3:referenceWithMetadata?2:0,
        score:evidence.reduce((sum,item)=>sum+item.points,0),evidence,knownPhoto,sameName,closeName,sameReference,
        sameSizes,sameDescription,referenceConflict,shared,imageChanged:Boolean(image(item)&&knownImages(identity).length&&!sourceHash),
        identity,product}
}

/** Cada grupo tem no máximo um dono; ciclos e empates permanecem para revisão. */
function globalAssignment(parsed,identities,byId) {
    const groups=sourceGroups(parsed)
    for(const group of groups){
        group.candidates=identities.map(identity=>candidate(group,identity,byId.get(identity.id))).filter(Boolean)
        const strong=group.candidates.filter(candidate=>candidate.eligible)
        const tier=Math.max(0,...strong.map(candidate=>candidate.tier))
        group.best=strong.filter(candidate=>candidate.tier===tier)
    }
    const proposals=new Map()
    for(const group of groups)if(group.best.length===1){
        const edge=group.best[0]
        if(!proposals.has(edge.id))proposals.set(edge.id,[])
        proposals.get(edge.id).push({group,edge})
    }
    const assignments=new Map()
    for(const entries of proposals.values()){
        // Várias fotografias só podem apontar para o mesmo cadastro se já forem conhecidas.
        const accepted=entries.length===1?entries:entries.filter(entry=>entry.edge.knownPhoto)
        for(const entry of accepted)assignments.set(entry.group.id,entry.edge)
    }
    return {groups,assignments}
}

function publicRow(record,product,products,identity) {
    const value=product||record.snapshot||{}
    return {id:record.id,nome:value.nome||record.nome,categoria:value.categoria||identity?.category||null,
        slug:value.slug||record.publicSlug||(product?productSlug(product,products):null),codigoFornecedor:value.codigoFornecedor??null,
        batchIds:list(record.batchIds),sourceIdentityStatus:identityLevel(identity),lastSeenAt:identity?.lastSeenAt??record.lastSeenAt??null,
        lastSeenRun:identity?.lastSeenRun??null,missingSince:identity?.missingSince??null,missingRuns:identity?.missingRuns||0,
        requiredMissingRuns:identity?.requiredMissingRuns??2,archived:isArchived(record)}
}

function ambiguityReasons(identity,groups,first,second) {
    const reasons=[]
    const edges=groups.flatMap(group=>group.candidates.filter(candidate=>candidate.id===identity?.id))
    if(identityLevel(identity)==='legacy-unresolved')reasons.push('produto-legado')
    if(edges.some(edge=>edge.imageChanged))reasons.push('imagem-mudou')
    if(groups.some(group=>group.best.length>1))reasons.push('homonimo')
    if(groups.some(group=>group.metadataConflict))reasons.push('dados-divergentes-na-fonte')
    if(groups.length>1)reasons.push('multiplas-fotos')
    if(groups.some(group=>group.item.sharedImage))reasons.push('ocorrencia-compartilhada')
    if(groups.length&&groups.every(group=>!reference(group.item.codigoFornecedor)))reasons.push('fonte-sem-referencia')
    if(first!==second)reasons.push('leituras-nao-confirmam-mesma-identidade')
    if(!reasons.length)reasons.push('dados-insuficientes')
    return unique(reasons)
}

const reasonCounts=rows=>Object.fromEntries(unique(rows.flatMap(row=>row.reasonCategories||[])).map(reason=>[reason,rows.filter(row=>(row.reasonCategories||[]).includes(reason)).length]))

export function reconciliationPeriod(now) {
    const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(now)
    const day=new Date(date+'T12:00:00Z'),weekday=day.getUTCDay()
    day.setUTCDate(day.getUTCDate()-((weekday+2)%7)) // Sexta-feira que inicia o período de revisão.
    return day.toISOString().slice(0,10)
}

export function projectIdentityMemory({map,rows,now=new Date(),runId,sourceHealthy}) {
    const next=structuredClone(map),period=reconciliationPeriod(now),byId=new Map(rows.map(row=>[row.id,row]))
    for(const identity of next.identities){
        const row=byId.get(identity.id)
        if(!row)continue
        const periods=[identity.lastSeenPeriod,identity.lastMissingPeriod,identity.lastObservationPeriod,
            identity.lastSeenAt?reconciliationPeriod(new Date(identity.lastSeenAt)):null].filter(Boolean).sort()
        const newestTime=Math.max(0,...[identity.lastSeenAt,identity.lastObservationAt,identity.missingSince].map(value=>Date.parse(value)).filter(Number.isFinite))
        if(period<(periods.at(-1)||'')||now.getTime()<newestTime)continue
        if(row.threeState==='PRESENTE'){
            const images=list(row.confirmedSourceImages)
            identity.sourceImages=[...list(identity.sourceImages),...images.filter(image=>!list(identity.sourceImages).some(known=>known.sha256===image.sha256))]
            if(images.length&&identityLevel(identity)==='legacy-unresolved'){
                identity.sourceIdentityStatus='strong';identity.confidence='strong'
                identity.establishedAt=now.toISOString();identity.establishedRun=runId
                identity.evidence=[...list(identity.evidence),{kind:'two-read-global-source-match',provenance:runId}]
            }
        }
        if(!sourceHealthy)continue
        identity.lastObservationAt=now.toISOString();identity.lastObservationRun=runId;identity.lastObservationPeriod=period
        if(row.threeState==='PRESENTE'){
            identity.lastSeenAt=now.toISOString();identity.lastSeenRun=runId;identity.lastSeenPeriod=period
            identity.missingSince=null;identity.missingRuns=0;identity.lastMissingRun=null;identity.lastMissingPeriod=null
        } else if(row.threeState==='AUSENTE_CONFIRMADO'&&identity.lastMissingRun!==runId&&identity.lastMissingPeriod!==period){
            identity.missingSince=identity.missingSince||now.toISOString()
            identity.missingRuns=(identity.missingRuns||0)+1;identity.lastMissingRun=runId;identity.lastMissingPeriod=period
        }
    }
    next.counts={strong:next.identities.filter(identity=>identityLevel(identity)==='strong').length,legacyResolved:next.identities.filter(identity=>identityLevel(identity)==='legacy-resolved').length,legacyUnresolved:next.identities.filter(identity=>identityLevel(identity)==='legacy-unresolved').length}
    return next
}

/** O mapa anterior à execução decide se uma ausência pode sequer ser confirmada. */
export function reconcileSourceIdentities({products,history,first,second,safety,now=new Date(),runId=safety.readings[0].id,allowArchive=false,allowRestore=false}) {
    const map=history.sourceIdentities
    assert.equal(map?.version,1,'Mapa de identidades ausente.')
    assert.equal(new Set(map.identities.map(identity=>identity.id)).size,map.identities.length,'Identidade duplicada no mapa.')
    const identities=[...map.identities,...list(map.archivedIdentities)],byId=new Map(products.map(product=>[productId(product,products),product]))
    const byIdentity=new Map(identities.map(identity=>[identity.id,identity]))
    const quarantine=safety.quarantine||{active:false,productIds:[],sourceKeys:[]}
    const available=parsed=>({...parsed,items:parsed.items.filter(item=>!quarantined(quarantine,item))})
    const [a,b]=[globalAssignment(available(first),identities,byId),globalAssignment(available(second),identities,byId)]
    const present=[],ambiguous=[],absentPublic=[],restoreCandidates=[],publicRows=[]
    for(const record of history.products){
        if(record.consolidatedInto)continue // A cor é resolvida pela identidade canônica; não é produto ausente.
        const product=byId.get(record.id),identity=byIdentity.get(record.id)
        const row=publicRow(record,product,products,identity)
        if(quarantine.productIds.includes(record.id)){
            const value={...row,scope:'public',threeState:'AMBIGUO',status:'ambíguo',reason:'AMBIGUIDADE_QUARENTENADA',reasonCategories:['quarentena'],positions:[],sourceKeys:[]}
            ambiguous.push(value);if(product)publicRows.push(value);continue
        }
        const assigned=(reading)=>reading.groups.filter(group=>reading.assignments.get(group.id)?.id===record.id)
        const firstFound=assigned(a),secondFound=assigned(b)
        const sameGroups=firstFound.length>0&&secondFound.length>0&&JSON.stringify(firstFound.map(group=>group.id).sort())===JSON.stringify(secondFound.map(group=>group.id).sort())
        const plausible=reading=>reading.groups.filter(group=>{
            if(!group.candidates.some(edge=>edge.id===record.id))return false
            const owner=reading.assignments.get(group.id)
            if(!owner||owner.id===record.id)return true
            const ownRefs=list(identity?.references).map(reference),otherRefs=list(owner.identity.references).map(reference),actual=reference(group.item.codigoFornecedor)
            if(actual&&ownRefs.length&&!ownRefs.includes(actual)&&otherRefs.includes(actual))return false
            const otherProduct=byId.get(owner.id)
            const confirmedDifferentVariant=product?.variantGroup&&product.variantGroup===otherProduct?.variantGroup&&knownImages(identity).length>0&&knownImages(owner.identity).includes(image(group.item))&&!knownImages(identity).includes(image(group.item))
            return !confirmedDifferentVariant
        })
        const possibleFirst=plausible(a),possibleSecond=plausible(b)
        if(sameGroups){
            const matches=secondFound.map(group=>b.assignments.get(group.id))
            const value={...row,threeState:'PRESENTE',status:'correto',positions:secondFound.flatMap(group=>group.positions),sourceKeys:unique(secondFound.flatMap(group=>group.items.map(item=>item.sourceKey))),
                sourceGroupIds:secondFound.map(group=>group.id),score:Math.max(...matches.map(match=>match.score)),
                evidence:unique(matches.flatMap(match=>match.evidence.map(evidence=>evidence.kind))),evidenceDetails:matches.map(match=>({groupId:match.groupId,score:match.score,evidence:match.evidence})),
                confirmedSourceImages:secondFound.map(group=>({sha256:image(group.item),role:'source',provenance:'two-read-global:'+runId,...(group.item.imageVisual?{visual:group.item.imageVisual}:{})})),
                reason:'atribuicao-global-unica-confirmada-nas-duas-leituras',reasonCategories:[],readings:safety.readings.map(read=>read.id)}
            if(row.archived)restoreCandidates.push({...value,status:'restaurável'})
            else {present.push(value);publicRows.push(value)}
            continue
        }
        if(row.archived)continue
        const hasPriorIdentity=identity&&identityLevel(identity)!=='legacy-unresolved'&&identity.establishedRun!==runId&&Number.isFinite(Date.parse(identity.establishedAt))&&Date.parse(identity.establishedAt)<Date.parse(safety.readings[0].startedAt)
        const sourceIdentitySearchable=knownImages(identity).length>0||list(identity?.references).length>0&&first.items.some(item=>reference(item.codigoFornecedor))&&second.items.some(item=>reference(item.codigoFornecedor))
        if(hasPriorIdentity&&sourceIdentitySearchable&&!firstFound.length&&!secondFound.length&&!possibleFirst.length&&!possibleSecond.length&&safety.reasons.length===0&&!quarantine.active){
            const value={...row,threeState:'AUSENTE_CONFIRMADO',status:'ausente-na-fonte',confirmed:true,positions:[],
                reason:'identidade-preexistente-pesquisada-sem-correspondencia-ou-alternativa-em-duas-leituras-saudaveis',reasonCategories:[],
                searchedEvidence:{reference:list(identity.references).length>0,typeName:true,sourceFingerprints:knownImages(identity).length,publicImageFingerprint:list(identity.publicImageHashes).length>0,historicalSourceKeys:list(identity.occurrenceBindings).length},
                readings:safety.readings,identityEstablishedAt:identity.establishedAt,identityEstablishedRun:identity.establishedRun}
            absentPublic.push(value);publicRows.push(value)
        } else {
            const groups=unique([...possibleFirst,...possibleSecond].map(group=>group.id)).map(id=>b.groups.find(group=>group.id===id)||a.groups.find(group=>group.id===id))
            const reasons=ambiguityReasons(identity,groups,firstFound.length,secondFound.length)
            if(!safety.reasons.length&&hasPriorIdentity&&!sourceIdentitySearchable)reasons.push('identidade-nao-pesquisavel-na-fonte-atual')
            if(!possibleFirst.length&&!possibleSecond.length&&safety.reasons.length)reasons.push('fonte-nao-saudavel-para-confirmar-ausencia')
            const value={...row,scope:'public',threeState:'AMBIGUO',status:'ambíguo',positions:unique(possibleSecond.flatMap(group=>group.positions)),sourceKeys:unique(possibleSecond.flatMap(group=>group.items.map(item=>item.sourceKey))),
                reason:reasons.join('; '),reasonCategories:reasons,score:Math.max(0,...groups.flatMap(group=>group.candidates.filter(edge=>edge.id===record.id).map(edge=>edge.score))),
                evidenceDetails:groups.map(group=>({groupId:group.id,candidates:group.candidates.filter(edge=>edge.id===record.id).map(edge=>({score:edge.score,evidence:edge.evidence,eligible:edge.eligible}))}))}
            ambiguous.push(value);publicRows.push(value)
        }
    }
    const projectedIdentityMap=projectIdentityMemory({map,rows:publicRows,now,runId,sourceHealthy:safety.reasons.length===0&&!quarantine.active})
    const projectedById=new Map(projectedIdentityMap.identities.map(identity=>[identity.id,identity]))
    for(const row of publicRows){
        const identity=projectedById.get(row.id)
        Object.assign(row,{projectedTemporal:{lastSeenAt:identity?.lastSeenAt??null,lastSeenRun:identity?.lastSeenRun??null,missingSince:identity?.missingSince??null,missingRuns:identity?.missingRuns||0,requiredMissingRuns:identity?.requiredMissingRuns??2}})
    }
    const sourceRows=second.items.map((item,index)=>({position:index+1,sourceKey:item.sourceKey,nome:item.nome,categoria:item.categoria,codigoFornecedor:item.codigoFornecedor??null,tamanhos:item.tamanhos??null,cores:item.cores??null,
        precoRegular:regularPrice(item.supplierPriceCents),descricao:item.descricao??null,imageSha256:image(item),sharedImage:item.sharedImage===true,status:'ambíguo',productIds:[]}))
    for(const row of sourceRows)if(quarantine.sourceKeys.includes(row.sourceKey))Object.assign(row,{status:'AMBIGUIDADE_QUARENTENADA',productIds:[]})
    const grouped=[],missingSource=[]
    for(const group of b.groups){
        const edge=b.assignments.get(group.id),sameFirst=a.assignments.get(group.id)?.id===edge?.id
        const related=group.candidates.length>0
        const sameNameGroups=b.groups.filter(other=>other!==group&&other.item.categoria===group.item.categoria&&name(other.item.nome)===name(group.item.nome))
        let status,classification,reasons
        if(edge&&sameFirst){status='correto';classification=group.positions.length>1?'repeticao-confirmada':'produto-correspondente';reasons=[]}
        else if(!related&&hash(image(group.item))&&explicitType(group.item.nome)&&!sameNameGroups.length&&!list(group.item.reviewReasons).length){status='faltando';classification='produto-fora-do-catalogo';reasons=[]}
        else {
            status='ambíguo'
            classification=sameNameGroups.length?'foto-adicional-ou-variante':group.item.sharedImage?'ocorrencia-compartilhada':related?'correspondencia-inconclusiva':'grupo-sem-identidade-suficiente'
            reasons=ambiguityReasons(null,[group],0,0).filter(reason=>reason!=='produto-legado')
            if(sameNameGroups.length)reasons.push('multiplas-fotos')
            if(!hash(image(group.item)))reasons.push('fingerprint-ausente')
        }
        const value={id:group.id,nome:group.item.nome,categoria:group.item.categoria,positions:group.positions,sourceKeys:group.items.map(item=>item.sourceKey),
            imageSha256:image(group.item),tamanhos:group.item.tamanhos??null,status,classification,relevant:related,productIds:edge&&sameFirst?[edge.id]:[],
            potentialProductIds:unique(group.candidates.map(candidate=>candidate.id)),reason:reasons.length?unique(reasons).join('; '):status==='correto'?'atribuicao-global-confirmada':'nenhuma-identidade-publica-plausivel',reasonCategories:unique(reasons),
            evidenceDetails:group.candidates.map(candidate=>({id:candidate.id,score:candidate.score,evidence:candidate.evidence,eligible:candidate.eligible}))}
        grouped.push(value)
        if(status==='faltando')missingSource.push({...value,scope:'source',position:group.positions[0],variant:false})
        if(status==='ambíguo')ambiguous.push({...value,scope:'source'})
        for(const position of group.positions)Object.assign(sourceRows[position-1],{status,productIds:value.productIds,sourceGroupId:group.id})
    }
    const automaticArchivingEnabled=history.reconciliation?.automaticArchivingEnabled===true
    const archiveBlockedReasons=[...safety.reasons]
    if(quarantine.active)archiveBlockedReasons.push('ambiguidade-critica-quarentenada')
    if(!automaticArchivingEnabled)archiveBlockedReasons.push('arquivamento-automatico-desabilitado')
    if(absentPublic.length>safety.policy.limit)archiveBlockedReasons.push('retirada-em-massa-acima-do-orcamento-historico')
    const archiveCandidates=absentPublic.filter(row=>{
        const identity=projectedById.get(row.id)
        return identity.allowAutomaticArchive===true&&identity.missingRuns>=identity.requiredMissingRuns
    }).map(row=>({...row,status:'candidato-a-arquivamento',eligibleForArchive:archiveBlockedReasons.length===0}))
    const homonyms=[]
    for(const item of present){
        const peers=present.filter(other=>other.categoria===item.categoria&&name(other.nome)===name(item.nome))
        if(peers.length>1&&!homonyms.some(other=>other.productIds.includes(item.id)))homonyms.push({nome:item.nome,categoria:item.categoria,productIds:peers.map(row=>row.id),status:'homonimos-ou-variantes-preservados'})
    }
    const identityCounts={strong:map.identities.filter(identity=>identityLevel(identity)==='strong').length,legacyResolved:map.identities.filter(identity=>identityLevel(identity)==='legacy-resolved').length,legacyUnresolved:map.identities.filter(identity=>identityLevel(identity)==='legacy-unresolved').length}
    const previousUnmatched=list(history.reconciliation?.baselineUnmatchedProductIds).map(id=>publicRows.find(row=>row.id===id)).filter(Boolean)
    return {version:2,matchingVersion:2,generatedAt:now.toISOString(),runId,automaticArchivingEnabled,allowArchive:allowArchive&&automaticArchivingEnabled,allowRestore,
        identityCounts,identityCoverage:identities.map(identity=>({id:identity.id,status:identityLevel(identity),evidence:identity.evidence})),
        present,ambiguous,absentPublic,archiveCandidates,proposedArchiveCandidates:absentPublic,restoreCandidates,missingSource,sourceRows,publicRows,sourceGroups:grouped,homonyms,previousUnmatched,projectedIdentityMap,
        ambiguityBreakdown:{public:reasonCounts(ambiguous.filter(row=>row.scope==='public')),source:reasonCounts(ambiguous.filter(row=>row.scope==='source'))},
        archiveBlockedReasons:unique(archiveBlockedReasons),safety:{...safety,automaticArchivingEnabled,safeToArchive:archiveBlockedReasons.length===0,safeToRestore:safety.reasons.length===0&&!quarantine.active,massRemovalBlocked:absentPublic.length>safety.policy.limit},
        counts:{publicBefore:products.length,sourceOccurrences:first.items.length,sourceOccurrencesSecond:second.items.length,present:present.length,publicAmbiguous:publicRows.filter(row=>row.threeState==='AMBIGUO').length,confirmedAbsent:absentPublic.length,
            absentPublic:absentPublic.length,archiveCandidates:archiveCandidates.length,proposedArchiveCandidates:absentPublic.length,restoreCandidates:restoreCandidates.length,missingSource:missingSource.length,missingVariants:0,
            ambiguous:ambiguous.length,sourceAmbiguous:ambiguous.filter(row=>row.scope==='source').length,sourceGroups:grouped.length,sourceRelevantGroups:grouped.filter(row=>row.relevant).length,sourceUnrelatedGroups:grouped.filter(row=>!row.relevant&&row.status==='faltando').length,sourceUnresolvedGroups:grouped.filter(row=>!row.relevant&&row.status==='ambíguo').length,archived:0,restored:0},
        planned:{archives:allowArchive&&archiveBlockedReasons.length===0?archiveCandidates.map(row=>row.id):[],restorations:allowRestore&&safety.reasons.length===0&&!quarantine.active?restoreCandidates.map(row=>row.id):[]}}
}

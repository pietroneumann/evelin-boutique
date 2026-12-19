import {assertSizeEvidence} from './grades-automaticas.mjs'
import fs from 'node:fs/promises'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {catalogFile, isStructuredCatalog, storefrontPath, writeProducts, readProducts, readSite, productId, productSlug, validateProducts, assertRuntimeUnchanged} from './model.mjs'
import {archivePolicy} from './reconciliacao.mjs'
import {projectIdentityMemory,reconciliationPeriod} from './correspondencia-global.mjs'
import {validateSourceIdentities} from './identidades.mjs'
import {assertArtifactPages} from '../pages-configuracao.mjs'

const repository = 'pietroneumann/evelin-boutique'
const domain = 'evelinboutiquedelivery.com.br'
const root = fileURLToPath(new URL('../../', import.meta.url))
const historyPath = 'data/catalog-history.json'
const permittedOldChanges = new Set(['novidade', 'blackFriday', 'precoBlackFriday'])
const imagePattern = /^assets\/imagens\/produtos\/[a-z0-9]+(?:-[a-z0-9]+)*\.(?:jpg|jpeg|png|webp|avif|gif)$/

function requireCondition(condition, message) {
    if(!condition) throw new Error(message)
}

function list(text) {
    return text.split('\0').filter(Boolean)
}

function git(args, {authenticated = false, optional = false} = {}) {
    const env = {...process.env, GIT_TERMINAL_PROMPT: '0', GIT_TRACE: '0', GIT_TRACE_CURL: '0', GIT_CURL_VERBOSE: '0'}
    if(authenticated){
        const credential = Buffer.from('x-access-token:' + process.env.GITHUB_TOKEN).toString('base64')
        // Credencial somente no ambiente deste processo; nunca nos argumentos ou no Git local.
        env.GIT_CONFIG_COUNT = '1'
        env.GIT_CONFIG_KEY_0 = 'http.https://github.com/.extraheader'
        env.GIT_CONFIG_VALUE_0 = 'AUTHORIZATION: basic ' + credential
    }
    const result = spawnSync('git', args, {cwd: root, env, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024})
    if(result.status !== 0 && !optional) throw new Error(`Git ${args[0]} falhou; confira acesso ao repositório e concorrência em main. Nenhum envio usa force.`)
    return {ok: result.status === 0, text: result.stdout || ''}
}

function assertActionsContext() {
    requireCondition(process.env.GITHUB_ACTIONS === 'true', 'Publicação permitida somente dentro do GitHub Actions.')
    requireCondition(process.env.GITHUB_REPOSITORY === repository && process.env.GITHUB_REF === 'refs/heads/main', 'Repositório ou branch fora do destino autorizado.')
    requireCondition(['schedule', 'workflow_dispatch'].includes(process.env.GITHUB_EVENT_NAME), 'Evento não autorizado para publicar o catálogo.')
    requireCondition(Boolean(process.env.GITHUB_TOKEN), 'GITHUB_TOKEN não fornecido ao passo de publicação.')
    requireCondition(git(['branch', '--show-current']).text.trim() === 'main', 'A branch ativa deve ser main.')
    const remote = git(['remote', 'get-url', 'origin']).text.trim()
    requireCondition([`https://github.com/${repository}`, `https://github.com/${repository}.git`].includes(remote), 'origin não corresponde ao repositório autorizado.')
}

async function api(endpoint, method = 'GET') {
    let response
    try {
        response = await fetch(`https://api.github.com/repos/${repository}${endpoint}`, {
            method,
            headers: {
                Accept: 'application/vnd.github+json',
                Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
                'X-GitHub-Api-Version': '2026-03-10',
                'User-Agent': 'Evelin-catalogo-semanal'
            },
            signal: AbortSignal.timeout(30000),
            redirect: 'error'
        })
    } catch {
        throw new Error(`Falha de conexão ao consultar GitHub ${endpoint}.`)
    }
    requireCondition(response.status === (method === 'POST' ? 201 : 200), `GitHub ${endpoint} respondeu HTTP ${response.status}; confira as permissões da automação.`)
    try { return await response.json() } catch { throw new Error('Resposta inválida da API do GitHub.') }
}

export function assertPagesConfiguration(pages, repo) {
    assertArtifactPages(pages,repo)
}

async function checkPages() {
    const [pages, repo] = await Promise.all([api('/pages'), api('')])
    assertPagesConfiguration(pages, repo)
}

function remoteHead() {
    const response = git(['ls-remote', '--exit-code', 'origin', 'refs/heads/main'], {authenticated: true}).text.trim()
    const match = /^([0-9a-f]{40})\s+refs\/heads\/main$/.exec(response)
    requireCondition(match, 'Não foi possível confirmar origin/main.')
    return match[1]
}

async function summary(text) {
    if(process.env.GITHUB_STEP_SUMMARY) await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, text + '\n', 'utf8')
}

const recordArchived = record => Boolean(record?.archivedAt || record?.status === 'archived')
const protectedFields = object => Object.fromEntries(Object.entries(object).filter(([key]) => !permittedOldChanges.has(key) && !['identityKey','slug'].includes(key)))
const validDate = value => typeof value === 'string' && Number.isFinite(Date.parse(value))
const hasCompleteSchema = history => history?.baseline && history?.source && Array.isArray(history?.batches)

function assertArchiveProof(record) {
    const readings=record.archiveEvidence?.readings
    requireCondition(Array.isArray(readings) && readings.length===2 && readings.every(read=>read.id && validDate(read.startedAt) && validDate(read.completedAt) && read.complete===true && read.httpChromeConsistent===true && read.imagesComplete===true), 'Arquivamento sem duas leituras completas e verificadas.')
    requireCondition(readings[0].id!==readings[1].id && readings[0].materialSignature && readings[0].materialSignature===readings[1].materialSignature && readings[0].imageSignature && readings[0].imageSignature===readings[1].imageSignature, 'Arquivamento sem fonte estável e independente.')
    const sourceSafety=record.archiveEvidence?.sourceSafety
    const anchors=sourceSafety?.anchors,range=sourceSafety?.expectedRange
    requireCondition(sourceSafety?.stable===true && Array.isArray(anchors) && anchors.length===2 && anchors.every(anchor=>anchor.recognized===true && typeof anchor.anchorUsed==='string' && anchor.anchorUsed.trim() && Number.isSafeInteger(anchor.frontier) && anchor.frontier>=0 && Number.isFinite(anchor.score) && anchor.score>=0 && ['alta','alta-com-fallback'].includes(anchor.confidence)), 'Arquivamento sem prova de âncora reconhecida nas duas leituras.')
    requireCondition(anchors[0].anchorUsed===anchors[1].anchorUsed && anchors[0].frontier===anchors[1].frontier, 'Arquivamento com fronteiras divergentes.')
    requireCondition(Number.isSafeInteger(range?.minimum) && range.minimum>0 && Number.isSafeInteger(range.maximum) && range.maximum>=range.minimum && readings.every(read=>Number.isSafeInteger(read.sourceCount) && read.sourceCount>=range.minimum && read.sourceCount<=range.maximum), 'Arquivamento sem quantidade da fonte dentro do intervalo histórico.')
}

function assertPriorSourceIdentity(id,record,beforeHistory,history) {
    const previous=beforeHistory.sourceIdentities?.identities?.find(identity=>identity.id===id)
    const current=history.sourceIdentities?.archivedIdentities?.find(identity=>identity.id===id)
    const first=record.archiveEvidence.readings[0]
    requireCondition(previous && current && ['strong','legacy-resolved'].includes(previous.sourceIdentityStatus), 'Retirada exige identidade de origem previamente confirmada e preservada no mapa arquivado.')
    requireCondition(previous.allowAutomaticArchive===true && current.allowAutomaticArchive===true, 'Identidade sem autorização prévia para arquivamento automático.')
    requireCondition(validDate(previous.establishedAt) && Date.parse(previous.establishedAt)<Date.parse(first.startedAt) && previous.establishedRun && previous.establishedRun!==first.id, 'Identidade criada na própria execução não autoriza retirada.')
    requireCondition(current.establishedAt===previous.establishedAt && current.establishedRun===previous.establishedRun && current.sourceIdentityStatus===previous.sourceIdentityStatus, 'Identidade anterior foi substituída durante o arquivamento.')
    requireCondition(!history.sourceIdentities.identities?.some(identity=>identity.id===id), 'Identidade arquivada continua no mapa público ativo.')
    const knownHashes=(previous.sourceImages || []).map(image=>image.sha256)
    requireCondition(knownHashes.every(sha=>current.sourceImages?.some(image=>image.sha256===sha)) && (previous.references || []).every(code=>current.references?.includes(code)), 'Arquivamento perdeu referências ou fingerprints de origem anteriores.')
    const required=current.requiredMissingRuns
    requireCondition(Number.isSafeInteger(required) && required>=Math.max(1,previous.requiredMissingRuns || 2) && (previous.sourceIdentityStatus==='strong'||required>=2), 'Arquivamento reduziu a cautela temporal da identidade.')
    requireCondition(Number.isSafeInteger(current.missingRuns) && current.missingRuns>=required && validDate(current.missingSince) && Date.parse(current.missingSince)<=Date.parse(first.completedAt), 'Quantidade de execuções ausentes ou missingSince insuficiente para retirada.')
    const period=reconciliationPeriod(new Date(first.startedAt))
    const priorCount=previous.missingRuns || 0
    const expectedCount=previous.lastMissingPeriod===period?priorCount:priorCount+1
    requireCondition(current.lastMissingRun===first.id && current.lastMissingPeriod===period && current.missingRuns===expectedCount, 'Memória de ausência não corresponde à execução e ao período semanal comprovados.')
    if(priorCount>0) requireCondition(previous.missingSince===current.missingSince && typeof previous.lastMissingPeriod==='string' && previous.lastMissingPeriod<=period, 'Histórico temporal de ausência foi reescrito ou está fora de ordem.')
    if(required===1) requireCondition(validDate(previous.lastSeenAt) && previous.lastSeenRun && previous.lastSeenRun!==first.id && Date.parse(previous.lastSeenAt)<Date.parse(first.startedAt), 'Retirada em uma execução exige presença confirmada anteriormente.')
}

function observationPublicationPlan({beforeSource,afterSource,history,beforeHistory,changedPaths,before}) {
    requireCondition(beforeSource===afterSource, 'Observação de identidades não pode alterar nenhum byte do site.')
    requireCondition(beforeHistory?.reconciliation?.persistObservations===true && history.reconciliation?.persistObservations===true, 'Persistência de observações não habilitada previamente; publicação somente de histórico bloqueada.')
    requireCondition(JSON.stringify([...new Set(changedPaths)].sort())===JSON.stringify([historyPath]), 'Observação permite somente o histórico de catálogo no commit.')
    requireCondition(beforeHistory.sourceIdentities?.version===1 && history.sourceIdentities?.version===1, 'Observação exige mapas de origem anteriores e preparados.')
    validateProducts(before,beforeHistory)
    validateProducts(before,history,before)
    validateSourceIdentities(beforeHistory.sourceIdentities,before)
    validateSourceIdentities(history.sourceIdentities,before)
    const evidence=history.reconciliation.lastObservationEvidence
    requireCondition(evidence && validDate(evidence.at) && typeof evidence.runId==='string' && evidence.runId && Array.isArray(evidence.states), 'Observação sem data, execução ou estados verificáveis.')
    requireCondition(Object.keys(evidence).every(key=>['at','runId','readings','sourceSafety','states','previousRun'].includes(key)), 'Prova de observação contém material fora do contrato autorizado.')
    requireCondition(evidence.previousRun===(beforeHistory.reconciliation.lastObservationEvidence?.runId??null), 'Observação perdeu a referência à execução anterior.')
    assertArchiveProof({archiveEvidence:{readings:evidence.readings,sourceSafety:evidence.sourceSafety}})
    requireCondition(evidence.readings.every(read=>Object.keys(read).every(key=>['id','index','startedAt','completedAt','httpChromeConsistent','complete','imagesComplete','sourceCount','materialSignature','imageSignature'].includes(key))), 'Leitura de observação contém material interno não necessário.')
    requireCondition(Object.keys(evidence.sourceSafety).every(key=>['anchors','expectedRange','stable'].includes(key)) && evidence.sourceSafety.anchors.every(anchor=>Object.keys(anchor).every(key=>['recognized','anchorUsed','frontier','score','confidence'].includes(key))) && Object.keys(evidence.sourceSafety.expectedRange).every(key=>['minimum','maximum','baseline','largestConfirmedBatch'].includes(key)), 'Segurança de observação contém material fora das evidências necessárias.')
    requireCondition(evidence.runId===evidence.readings[0].id && evidence.runId!==evidence.previousRun, 'Observação não representa uma execução independente nova.')
    const previousAt=beforeHistory.reconciliation.lastObservationEvidence?.at
    requireCondition(!previousAt || validDate(previousAt)&&Date.parse(evidence.at)>=Date.parse(previousAt), 'Observação fora da ordem temporal do histórico.')
    const ids=before.map(product=>productId(product,before)),states=new Map()
    const previousIdentities=new Map(beforeHistory.sourceIdentities.identities.map(identity=>[identity.id,identity]))
    for(const state of evidence.states){
        requireCondition(state && typeof state.id==='string' && ids.includes(state.id) && !states.has(state.id) && ['PRESENTE','AMBIGUO','AUSENTE_CONFIRMADO'].includes(state.state), 'Estado de observação duplicado, desconhecido ou fora do catálogo.')
        requireCondition(Object.keys(state).every(key=>['id','state','confirmedSourceImages'].includes(key)), 'Observação contém dados fora das evidências autorizadas.')
        requireCondition(state.confirmedSourceImages===undefined || state.state==='PRESENTE'&&Array.isArray(state.confirmedSourceImages), 'Fingerprint novo só pode acompanhar presença confirmada.')
        for(const image of state.confirmedSourceImages||[]){
            requireCondition(image && /^[a-f0-9]{64}$/u.test(image.sha256) && image.role==='source' && image.provenance==='two-read-global:'+evidence.runId && Object.keys(image).every(key=>['sha256','role','provenance','visual'].includes(key)), 'Fingerprint de observação sem prova das duas leituras.')
        }
        if(state.state==='AUSENTE_CONFIRMADO'){
            const identity=previousIdentities.get(state.id)
            requireCondition(identity.sourceIdentityStatus!=='legacy-unresolved' && validDate(identity.establishedAt) && Date.parse(identity.establishedAt)<Date.parse(evidence.readings[0].startedAt) && identity.establishedRun!==evidence.runId, 'Ausência observada exige identidade confirmada antes da execução.')
            requireCondition(identity.sourceImages.length>0 || identity.references.length>0, 'Ausência observada sem identidade de origem pesquisável.')
        }
        states.set(state.id,state)
    }
    requireCondition(states.size===ids.length,'Observação não cobre todos os produtos públicos.')
    const rows=ids.map(id=>({id,threeState:states.get(id).state,...(states.get(id).confirmedSourceImages?{confirmedSourceImages:states.get(id).confirmedSourceImages}:{})}))
    const projection=projectIdentityMemory({map:beforeHistory.sourceIdentities,rows,now:new Date(evidence.at),runId:evidence.runId,sourceHealthy:true})
    requireCondition(JSON.stringify(projection)===JSON.stringify(history.sourceIdentities), 'Mapa observado diverge da projeção segura: identidade, referências ou memória foram alteradas.')
    const expected=structuredClone(beforeHistory)
    expected.sourceIdentities=projection
    expected.reconciliation.lastObservationEvidence=evidence
    requireCondition(JSON.stringify(expected)===JSON.stringify(history), 'Observação alterou dados fora do mapa e da prova de leitura.')
    requireCondition(JSON.stringify(beforeHistory.sourceIdentities)!==JSON.stringify(projection),'Observação sem mudança de memória não gera commit vazio.')
    return {observationOnly:true,files:[historyPath],newProducts:[],restoredProducts:[],archivedProducts:[],imageRecords:[]}
}

export function publicationPlan({beforeSource, afterSource, history, beforeHistory, changedPaths, trackedPaths}) {
    const dataFile=isStructuredCatalog(beforeSource)?storefrontPath:'script.js'
    requireCondition(JSON.stringify(beforeHistory?.campaigns ?? null) === JSON.stringify(history.campaigns ?? null), 'A atualização automática não pode alterar o estado das campanhas.')
    const sizeProof=history.lastSizeUpdate
    if(sizeProof && JSON.stringify(sizeProof)!==JSON.stringify(beforeHistory?.lastSizeUpdate)){
        const prior=readProducts(beforeSource),graded=assertSizeEvidence({proof:sizeProof,products:prior,history:beforeHistory})
        const gradedSource=writeProducts(beforeSource,graded)
        if(JSON.stringify(readProducts(afterSource))===JSON.stringify(graded)){
            const expected={...beforeHistory,lastSizeUpdate:sizeProof}
            requireCondition(JSON.stringify(history)===JSON.stringify(expected),'Grade isolada alterou outro histórico.')
            assertRuntimeUnchanged(beforeSource,afterSource)
            requireCondition(JSON.stringify([...changedPaths].sort())===JSON.stringify([historyPath,dataFile].sort()),'Grade alterou arquivos indevidos.')
            return {files:[dataFile,historyPath].sort(),newProducts:[],restoredProducts:[],archivedProducts:[],imageRecords:[]}
        }
        // Revalida o restante com a grade comprovada como base, sem liberar outros campos.
        return publicationPlan({beforeSource:gradedSource,afterSource,history,beforeHistory:{...beforeHistory,lastSizeUpdate:sizeProof},changedPaths,trackedPaths})
    }
    const before = readProducts(beforeSource), after = readProducts(afterSource)
    const idsBefore = before.map(p => productId(p, before)), idsAfter = after.map(p => productId(p, after))
    requireCondition(new Set(idsAfter).size === after.length, 'O commit automático exige produtos novos sem colisão de identidade.')
    if(idsBefore.length===idsAfter.length && idsBefore.every((id,index)=>id===idsAfter[index]) && changedPaths.length===1 && changedPaths[0]===historyPath) return observationPublicationPlan({beforeSource,afterSource,history,beforeHistory,changedPaths,before})
    requireCondition(idsBefore.length!==idsAfter.length || idsBefore.some(id=>!idsAfter.includes(id)), 'O commit automático exige produtos novos, restaurações ou arquivamentos confirmados.')
    const records = new Map(history.products?.map(p => [p.id, p]))
    const previousRecords = new Map(beforeHistory?.products?.map(record=>[record.id,record]) || [])
    requireCondition(history.schemaVersion === 1 && records.size === history.products.length && [...records.values()].filter(record=>!recordArchived(record)&&!record.consolidatedInto).length === after.length, 'Histórico não corresponde ao catálogo preparado.')
    requireCondition(idsAfter.every(id => records.has(id) && !recordArchived(records.get(id))), 'Produto sem registro ativo no histórico.')
    if(hasCompleteSchema(history)) validateProducts(after,history,before)
    if(hasCompleteSchema(beforeHistory)) validateProducts(before,beforeHistory)
    for(const [id,prior] of previousRecords){
        const record=records.get(id)
        requireCondition(record,'Registro histórico removido definitivamente.')
        requireCondition(record.evidence?.imageSha256===prior.evidence?.imageSha256,'Fingerprint principal histórico foi alterado.')
        if(prior.consolidatedInto) requireCondition(JSON.stringify(record.snapshot)===JSON.stringify(prior.snapshot)
            && record.consolidatedInto===prior.consolidatedInto && record.consolidatedVariationId===prior.consolidatedVariationId
            && record.consolidatedAt===prior.consolidatedAt && record.consolidationReason===prior.consolidationReason
            && record.publicSlug===prior.publicSlug,'Consolidação histórica foi alterada sem revisão manual.')
        if(recordArchived(prior)&&recordArchived(record)) requireCondition(JSON.stringify(prior.snapshot)===JSON.stringify(record.snapshot) && (prior.publicSlug || prior.snapshot?.slug)===(record.publicSlug || record.snapshot?.slug),'Snapshot arquivado foi alterado sem restauração.')
    }
    const current = new Map(after.map((p, index) => [idsAfter[index], p]))
    const previous = new Set(idsBefore)
    const archivedProducts=[]
    for(const [index, old] of before.entries()){
        const product = current.get(idsBefore[index])
        if(!product){
            requireCondition(beforeHistory?.reconciliation?.automaticArchivingEnabled===true && history.reconciliation?.automaticArchivingEnabled===true, 'Arquivamento automático não habilitado previamente; publicação de retiradas bloqueada.')
            const record=records.get(idsBefore[index]),prior=previousRecords.get(idsBefore[index])
            requireCondition(prior && !recordArchived(prior) && recordArchived(record), 'Produto antigo removido sem transição histórica de arquivamento.')
            requireCondition(validDate(record.archivedAt) && record.archiveReason==='ausente-na-fonte' && record.snapshot, 'Arquivamento sem snapshot, data ou motivo confirmado.')
            requireCondition(record.snapshot.identityKey===idsBefore[index] && (record.publicSlug || record.snapshot.slug)===productSlug(old,before), 'Arquivamento alterou ID ou deep link histórico.')
            requireCondition(JSON.stringify(protectedFields(old))===JSON.stringify(protectedFields(record.snapshot)), 'Snapshot de arquivamento alterou dado protegido.')
            assertArchiveProof(record)
            assertPriorSourceIdentity(idsBefore[index],record,beforeHistory,history)
            archivedProducts.push(old)
            continue
        }
        requireCondition(JSON.stringify(protectedFields(old)) === JSON.stringify(protectedFields(product)), 'Um campo protegido de produto antigo foi alterado.')
        requireCondition(productId(product,after)===idsBefore[index] && productSlug(old, before) === productSlug(product, after), 'Deep link existente foi alterado.')
    }
    if(archivedProducts.length) requireCondition(archivedProducts.length<=archivePolicy(before,beforeHistory).limit, 'Arquivamento em massa excede o orçamento histórico.')
    try {assertRuntimeUnchanged(beforeSource,afterSource)} catch {throw new Error('Código fora do array produtos foi alterado.')}
    requireCondition(!/\b(?:precoBase|precoFornecedor|supplierPrice|custoFornecedor)\b/.test(afterSource), 'Dado interno de preço encontrado no código público.')
    const added=after.filter(product=>!previous.has(productId(product,after)))
    const restoredProducts=[],newProducts=[]
    for(const product of added){
        const id=productId(product,after),prior=previousRecords.get(id),record=records.get(id)
        if(record.restoredAt) requireCondition(prior,'Restauração exige o histórico anterior ao commit.')
        if(prior){
            requireCondition(recordArchived(prior) && prior.snapshot, 'Cadastro histórico ativo não pode ser recriado como produto novo.')
            requireCondition(!recordArchived(record) && validDate(record.restoredAt), 'Restauração sem transição histórica confirmada.')
            requireCondition(product.identityKey===id && productSlug(product,after)===(prior.publicSlug || prior.snapshot.slug), 'Restauração alterou ID ou deep link histórico.')
            requireCondition(JSON.stringify(protectedFields(product))===JSON.stringify(protectedFields(prior.snapshot)), 'Restauração alterou dado protegido do snapshot.')
            requireCondition(imagePattern.test(product.imagem) && trackedPaths.includes(product.imagem), 'Restauração exige imagem histórica preservada.')
            restoredProducts.push(product)
        } else newProducts.push(product)
    }
    requireCondition(newProducts.length || restoredProducts.length || archivedProducts.length, 'O commit automático exige produtos novos, restaurações ou arquivamentos confirmados.')
    const archivedRecords=[...records.values()].filter(recordArchived)
    const tombstones=readSite(afterSource).archivedProducts.map(item=>JSON.stringify([item.id,item.slug])).sort()
    const expectedTombstones=archivedRecords.map(record=>JSON.stringify([record.id,record.publicSlug || record.snapshot?.slug])).sort()
    requireCondition(JSON.stringify(tombstones)===JSON.stringify(expectedTombstones), 'Índice público de arquivados não corresponde ao histórico.')
    const newImages = newProducts.map(p => p.imagem)
    const existingImages = new Set(before.map(p => p.imagem))
    requireCondition(new Set(newImages).size === newImages.length, 'Produtos novos compartilham uma imagem final sem revisão.')
    for(const product of newProducts){
        requireCondition(product.disponivel === true && product.entregaRapida === false && product.novidade === true && product.blackFriday === false, 'Estado inválido em produto novo.')
        requireCondition(imagePattern.test(product.imagem) && !product.imagem.includes('-original.') && !existingImages.has(product.imagem) && !trackedPaths.includes(product.imagem), 'Imagem nova possui caminho inseguro ou sobrescreve arquivo existente.')
    }
    const allowed = [dataFile, historyPath, ...newImages].sort()
    const changed = [...new Set(changedPaths)].sort()
    requireCondition(JSON.stringify(changed) === JSON.stringify(allowed), 'A atualização contém arquivos fora da lista autorizada ou está incompleta.')
    return {files: allowed, newProducts, restoredProducts, archivedProducts, imageRecords: newProducts.map(p => ({path: p.imagem, sha256: records.get(productId(p, after))?.evidence?.imageSha256}))}
}

async function preflight() {
    assertActionsContext()
    requireCondition(git(['status', '--porcelain']).text.trim() === '', 'A execução deve começar com árvore de trabalho limpa.')
    const base = git(['rev-parse', 'HEAD']).text.trim()
    requireCondition(base === remoteHead(), 'main mudou; reinicie a execução sem rebase ou force.')
    await checkPages()
    if(process.env.GITHUB_OUTPUT) await fs.appendFile(process.env.GITHUB_OUTPUT, `base_sha=${base}\n`, 'utf8')
    await summary('### Publicação preparada\nBranch main e configuração existente do GitHub Pages conferidas. Nenhuma configuração, credencial ou arquivo público foi alterado nesta conferência.')
}

async function publish() {
    assertActionsContext()
    requireCondition(process.env.CATALOG_PUBLISH_ALLOWED === 'true', 'Falta a autorização explícita do passo de publicação.')
    const base = process.env.CATALOG_BASE_SHA
    requireCondition(/^[0-9a-f]{40}$/.test(base || '') && git(['rev-parse', 'HEAD']).text.trim() === base && remoteHead() === base, 'O estado de main mudou durante a atualização; nada será enviado.')
    requireCondition(git(['diff', '--cached', '--name-only']).text.trim() === '', 'Stage inesperado antes da publicação.')
    await checkPages()
    const dataFile=catalogFile(root)
    const beforeSource = git(['show', 'HEAD:'+dataFile]).text
    const afterSource = await fs.readFile(path.join(root, dataFile), 'utf8')
    const history = JSON.parse(await fs.readFile(path.join(root, historyPath), 'utf8'))
    const beforeHistory = JSON.parse(git(['show','HEAD:'+historyPath]).text)
    const changedPaths = [...list(git(['diff', '--name-only', '--no-renames', '-z']).text), ...list(git(['ls-files', '--others', '--exclude-standard', '-z']).text)]
    const trackedPaths = list(git(['ls-files', '-z']).text)
    const plan = publicationPlan({beforeSource, afterSource, history, beforeHistory, changedPaths, trackedPaths})
    const canonicalRoot = await fs.realpath(root)
    for(const relative of plan.files){
        const file = path.join(root, relative), stat = await fs.lstat(file)
        requireCondition(stat.isFile() && !stat.isSymbolicLink() && stat.size > 0 && path.relative(canonicalRoot, await fs.realpath(file)).split(path.sep).join('/') === relative, 'Arquivo preparado ausente, vazio ou fora do projeto.')
    }
    for(const image of plan.imageRecords){
        const file = path.join(root, image.path)
        requireCondition(createHash('sha256').update(await fs.readFile(file)).digest('hex') === image.sha256, 'A integridade da imagem preparada não confere com o histórico.')
    }
    git(['diff', '--check'])
    git(['add', '--', ...plan.files])
    const staged = list(git(['diff', '--cached', '--name-only', '-z']).text).sort()
    requireCondition(JSON.stringify(staged) === JSON.stringify(plan.files), 'Stage fora do plano validado.')
    git(['diff', '--cached', '--check'])
    requireCondition(remoteHead() === base, 'main mudou antes do commit; execução interrompida sem envio.')
    git(['config', '--local', 'user.name', 'github-actions[bot]'])
    git(['config', '--local', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com'])
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit'}).formatToParts(new Date()).map(p => [p.type, p.value]))
    const date = `${parts.year}-${parts.month}-${parts.day}`
    git(['commit', '-m', `chore: atualiza catálogo semanal ${date}`])
    const commit = git(['rev-parse', 'HEAD']).text.trim()
    requireCondition(remoteHead() === base, 'main mudou após o commit local; ele não será enviado. Reinicie sem force.')
    const push = git(['push', 'origin', 'HEAD:refs/heads/main'], {authenticated: true, optional: true})
    requireCondition(push.ok || remoteHead() === commit, 'Push não confirmado; confira origin/main. Não houve force nem reescrita do histórico.')
    await summary(`### Commit enviado\nCommit: \`${commit}\` em origin/main. Arquivos: ${plan.files.length}. Produtos novos: ${plan.newProducts.length}; restaurados: ${plan.restoredProducts.length}; arquivados: ${plan.archivedProducts.length}.\nRestaurados: ${plan.restoredProducts.map(product=>product.nome).join('; ') || 'Nenhum'}.\nArquivados: ${plan.archivedProducts.map(product=>product.nome).join('; ') || 'Nenhum'}.`)
    const destination = process.env.EVELIN_PUBLICADOR === 'cloudflare' ? 'Cloudflare Workers' : 'GitHub Pages'
    await summary(`O job seguinte confere este commit e publica somente o artefato validado em ${destination}.`)
    if(process.env.GITHUB_OUTPUT) await fs.appendFile(process.env.GITHUB_OUTPUT, `commit=${commit}\n`, 'utf8')
}

async function main() {
    requireCondition(process.argv.length === 3 && ['--preflight', '--publish'].includes(process.argv[2]), 'Use --preflight ou --publish; nenhum comando publica fora do GitHub Actions.')
    if(process.argv[2] === '--preflight') await preflight()
    else await publish()
}

if(process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)){
    main().catch(async error => {
        console.error(error.message)
        await summary('### Falha na preparação/publicação\n' + error.message).catch(() => {})
        process.exitCode = 1
    })
}

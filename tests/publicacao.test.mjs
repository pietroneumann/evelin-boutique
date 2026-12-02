import test from 'node:test'
import assert from 'node:assert/strict'
import {assertPagesConfiguration, publicationPlan} from '../scripts/catalogo/publicar.mjs'
import {productId,productSlug,SOURCE_URL} from '../scripts/catalogo/model.mjs'
import {imageURL, persistentImageURL, requestBytes} from '../scripts/catalogo/imagens.mjs'
import {buildSourceIdentities} from '../scripts/catalogo/identidades.mjs'
import {projectIdentityMemory} from '../scripts/catalogo/correspondencia-global.mjs'

const product = (name, file, code = null) => ({
    nome: name, codigoFornecedor: code, categoria: 'Vestidos', preco: null,
    precoRegular: null, precoBlackFriday: null, tamanhos: ['P'], cores: null,
    novidade: true, blackFriday: false, disponivel: true, entregaRapida: false,
    imagem: 'assets/imagens/produtos/' + file
})
const source = products => 'let produtos = ' + JSON.stringify(products, null, 4) + '\n\nfunction funcionamento() { return true }\n'

function fixture() {
    const before = [product('Vestido Teste', 'vestido-teste.jpg', '0001')]
    const after = [...structuredClone(before), product('Vestido Teste', 'vestido-teste-novo.jpg')]
    const history = {schemaVersion: 1, products: after.map(p => ({id: productId(p, after), evidence: {imageSha256: 'a'.repeat(64)}}))}
    const options = {
        beforeSource: source(before), afterSource: source(after), history,
        changedPaths: ['script.js', 'data/catalog-history.json', after[1].imagem],
        trackedPaths: ['script.js', 'data/catalog-history.json', before[0].imagem]
    }
    return {before, after, options}
}

test('Pages aceita somente origem e identidade já autorizadas', () => {
    const pages = {build_type: 'legacy', source: {branch: 'main', path: '/'}, cname: 'evelinboutiquedelivery.com.br', https_enforced: true}
    assert.doesNotThrow(() => assertPagesConfiguration(pages, {default_branch: 'main'}))
    for(const changed of [{...pages, build_type: 'workflow'}, {...pages, source: {branch: 'gh-pages', path: '/'}}, {...pages, cname: 'outro.example'}, {...pages, https_enforced: false}]){
        assert.throws(() => assertPagesConfiguration(changed, {default_branch: 'main'}))
    }
    assert.throws(() => assertPagesConfiguration(pages, {default_branch: 'outra'}))
})

test('Publicação permite homônimo distinto, imagem nova e arquivos exatos', () => {
    const {options} = fixture(), plan = publicationPlan(options)
    assert.deepEqual(plan.files, options.changedPaths.toSorted())
    assert.equal(plan.newProducts.length, 1)
    assert.equal(plan.imageRecords[0].sha256, 'a'.repeat(64))
})

test('publicação automática não pode reativar ou apagar a configuração de campanha encerrada',()=>{
    const {options}=fixture()
    options.beforeHistory={campaigns:{blackFriday:{active:false}}}
    options.history.campaigns={blackFriday:{active:true}}
    assert.throws(()=>publicationPlan(options),/estado das campanhas/u)
    delete options.history.campaigns
    assert.throws(()=>publicationPlan(options),/estado das campanhas/u)
})

test('Publicação rejeita alteração fora dos arquivos planejados', () => {
    for(const extra of ['README.md', 'index.html', 'verificacao/relatorio.json', '.github/workflows/injetado.yml']){
        const {options} = fixture()
        assert.throws(() => publicationPlan({...options, changedPaths: [...options.changedPaths, extra]}), /fora da lista/)
    }
    const {options} = fixture()
    assert.throws(() => publicationPlan({...options, changedPaths: options.changedPaths.slice(0, 2)}), /incompleta/)
})

test('Publicação não altera campos antigos nem código do aplicativo', () => {
    for(const [field, value] of [['precoRegular', 7], ['tamanhos', ['G']], ['entregaRapida', true], ['imagem', 'assets/imagens/produtos/outro.jpg'], ['nome', 'Nome diferente']]){
        const {after, options} = fixture()
        after[0][field] = value
        assert.throws(() => publicationPlan({...options, afterSource: source(after)}))
    }
    const {options} = fixture()
    assert.throws(() => publicationPlan({...options, afterSource: options.afterSource.replace('return true', 'return false')}), /fora do array/)
})

test('Publicação bloqueia remoção, colisão de referência e mudança de deep link', () => {
    const {before, after, options} = fixture()
    assert.throws(() => publicationPlan({...options, afterSource: source(before)}), /exige produtos novos/)
    after[1].codigoFornecedor = '0001'
    assert.throws(() => publicationPlan({...options, afterSource: source(after)}))
    const second = fixture()
    assert.throws(() => publicationPlan({...second.options, afterSource: source(second.after.toReversed())}), /Deep link/)
})

test('Publicação bloqueia imagem existente, nome inseguro e original de processamento', () => {
    const {options, after} = fixture()
    assert.throws(() => publicationPlan({...options, trackedPaths: [...options.trackedPaths, after[1].imagem]}), /sobrescreve/)
    for(const file of ['Vestido.jpg', '../fora.jpg', 'vestido original.jpg', 'vestido-original.jpg']){
        const item = fixture()
        item.after[1].imagem = 'assets/imagens/produtos/' + file
        item.options.history.products[1].id = productId(item.after[1], item.after)
        item.options.changedPaths[2] = item.after[1].imagem
        assert.throws(() => publicationPlan({...item.options, afterSource: source(item.after)}), /caminho inseguro/)
    }
})

test('Publicação exige produto novo comprável, sem Entrega rápida e fora da promoção', () => {
    for(const [field, value] of [['entregaRapida', true], ['disponivel', false], ['novidade', false], ['blackFriday', true]]){
        const {after, options} = fixture()
        after[1][field] = value
        assert.throws(() => publicationPlan({...options, afterSource: source(after)}), /Estado inválido/)
    }
})

test('Publicação exige histórico correspondente ao catálogo', () => {
    const {options} = fixture()
    options.history.products.pop()
    assert.throws(() => publicationPlan(options), /Histórico não corresponde/)
})

test('Histórico público preserva URL estável e descarta assinaturas ou credenciais', () => {
    assert.equal(persistentImageURL('https://lh3.googleusercontent.com/imagem-publica=w1280'), 'https://lh3.googleusercontent.com/imagem-publica')
    for(const url of [
        'https://sites.google.com/sitesv-images-rt/assinatura-sintetica=w1280',
        'https://sites.google.com/sitesv/imagem-sintetica',
        'https://lh3.googleusercontent.com/imagem?token=valor-sintetico',
        'https://lh3.googleusercontent.com/imagem?X-Goog-Signature=valor-sintetico',
        'https://lh3.googleusercontent.com/imagem?X-Amz-Credential=valor-sintetico',
        'https://usuario:senha@lh3.googleusercontent.com/imagem',
        'http://lh3.googleusercontent.com/imagem',
        'https://127.0.0.1/imagem',
    ]) assert.equal(persistentImageURL(url), null)
})

test('URL assinada continua permitida para download em memória sem persistir no histórico', async () => {
    const url = 'https://sites.google.com/sitesv-images-rt/assinatura-sintetica=w1280'
    assert.ok(imageURL(url))
    assert.equal(persistentImageURL(url), null)
    let requested
    const result = await requestBytes(url, {fetchImpl:async current => {requested=current;return new Response(new Uint8Array([1,2,3]), {headers:{'content-type':'image/jpeg'}})}})
    assert.equal(requested, url)
    assert.deepEqual([...result.bytes], [1,2,3])
    assert.equal(result.url, url)
})

const sourceWithArchives=(products,archivedProducts=[])=>'let produtos = '+JSON.stringify(products,null,4)+'\n\nconst produtosArquivados = '+JSON.stringify(archivedProducts,null,4)+'\n\nfunction funcionamento() { return true }\n'
function transitionFixture(mode='archive'){
    const first=product('Vestido Preservado','vestido-preservado.jpg','0011')
    const other={...product('Vestido Histórico','vestido-historico.jpg','0012'),entregaRapida:true}
    const all=[first,other]
    for(const p of all){p.identityKey=productId(p,all);p.slug=productSlug(p,all)}
    const records=all.map(p=>({id:p.identityKey,nome:p.nome,batchIds:['atual'],blackFridayEligible:true,publicSlug:p.slug,evidence:{imageSha256:'a'.repeat(64),imageUrls:[],sourceKeys:[]}}))
    const historyBase={schemaVersion:1,source:{url:SOURCE_URL},reconciliation:{automaticArchivingEnabled:true},baseline:{productCount:2,fastDeliveryIds:[other.identityKey]},batches:[{id:'atual',legacy:false,productIds:all.map(p=>p.identityKey)}],products:records}
    const when='2026-11-29T12:00:00Z'
    const archive=record=>({...record,status:'archived',archivedAt:when,archiveReason:'ausente-na-fonte',snapshot:structuredClone(other),archiveEvidence:{reason:'ausente-confirmado',readings:[1,2].map(number=>({id:'leitura-'+number,startedAt:'2026-11-29T10:00:00Z',completedAt:'2026-11-29T10:01:00Z',sourceCount:2,complete:true,httpChromeConsistent:true,imagesComplete:true,materialSignature:'f'.repeat(64),imageSignature:'e'.repeat(64)})),sourceSafety:{stable:true,expectedRange:{minimum:1,maximum:3},anchors:[1,2].map(()=>({recognized:true,anchorUsed:'atual',frontier:0,score:100,confidence:'alta'}))}}})
    let before=structuredClone(all),after=structuredClone([first]),beforeHistory=structuredClone(historyBase),history=structuredClone(historyBase)
    let beforeTombstones=[],afterTombstones=[{id:other.identityKey,slug:other.slug}]
    if(mode==='archive') history.products[1]=archive(history.products[1])
    else{
        before=structuredClone([first]);after=structuredClone(all)
        beforeHistory.products[1]=archive(beforeHistory.products[1])
        history.products[1]={...archive(history.products[1]),archivedAt:null,status:'active',restoredAt:'2026-11-30T12:00:00Z'}
        beforeTombstones=afterTombstones;afterTombstones=[]
    }
    const sourceIdentity=product=>({id:product.identityKey,sourceIdentityStatus:'strong',allowAutomaticArchive:true,establishedAt:'2026-11-01T12:00:00Z',establishedRun:'bootstrap-anterior',references:[product.codigoFornecedor],sourceImages:[{sha256:'a'.repeat(64)}],requiredMissingRuns:2,missingRuns:1,missingSince:'2026-11-20T12:00:00Z',lastMissingRun:'sexta-anterior',lastMissingPeriod:'2026-11-20'})
    const allIdentities=all.map(sourceIdentity)
    const archivedIdentity={...sourceIdentity(other),missingRuns:2,lastMissingRun:'leitura-1',lastMissingPeriod:'2026-11-27'}
    if(mode==='archive'){
        beforeHistory.sourceIdentities={version:1,identities:structuredClone(allIdentities),archivedIdentities:[]}
        history.sourceIdentities={version:1,identities:[structuredClone(allIdentities[0])],archivedIdentities:[archivedIdentity]}
    } else {
        beforeHistory.sourceIdentities={version:1,identities:[structuredClone(allIdentities[0])],archivedIdentities:[archivedIdentity]}
        history.sourceIdentities={version:1,identities:structuredClone(allIdentities),archivedIdentities:[]}
    }
    return {first,other,before,after,beforeHistory,history,beforeTombstones,afterTombstones,options:{beforeSource:sourceWithArchives(before,beforeTombstones),afterSource:sourceWithArchives(after,afterTombstones),beforeHistory,history,changedPaths:['script.js','data/catalog-history.json'],trackedPaths:['script.js','data/catalog-history.json',...all.map(p=>p.imagem)]}}
}

test('publicação de arquivamento isolado mantém imagem física e commit somente dos dados',()=>{
    const {options,other}=transitionFixture()
    const plan=publicationPlan(options)
    assert.deepEqual(plan.files,['data/catalog-history.json','script.js'])
    assert.equal(plan.archivedProducts.length,1);assert.equal(plan.archivedProducts[0].identityKey,other.identityKey)
    assert.equal(plan.newProducts.length,0);assert.equal(plan.restoredProducts.length,0);assert.deepEqual(plan.imageRecords,[])
})

test('publicação de restauração isolada preserva identidade, link, imagem e Entrega rápida',()=>{
    const {options,other}=transitionFixture('restore')
    const plan=publicationPlan(options)
    assert.equal(plan.restoredProducts.length,1);assert.equal(plan.restoredProducts[0].identityKey,other.identityKey)
    assert.equal(plan.restoredProducts[0].slug,other.slug);assert.equal(plan.restoredProducts[0].entregaRapida,true)
    assert.deepEqual(plan.files,['data/catalog-history.json','script.js']);assert.deepEqual(plan.imageRecords,[])
})

test('retirada sem histórico anterior e prova independente nunca é publicada',()=>{
    const value=transitionFixture()
    assert.throws(()=>publicationPlan({...value.options,beforeHistory:undefined}),/não habilitado previamente|sem transição histórica/)
    for(const mutation of [record=>{delete record.archivedAt},record=>{record.archiveReason='outro-motivo'},record=>{record.archiveEvidence.readings.pop()},record=>{record.archiveEvidence.readings[1].id=record.archiveEvidence.readings[0].id},record=>{record.archiveEvidence.readings[1].imageSignature='diferente'}]){
        const fixture=transitionFixture();mutation(fixture.options.history.products[1]);assert.throws(()=>publicationPlan(fixture.options))
    }
})

test('publicação de retirada fica desabilitada por padrão mesmo com todas as provas válidas',()=>{
    for(const field of ['beforeHistory','history'])for(const state of [undefined,false]){
        const fixture=transitionFixture()
        if(state===undefined)delete fixture.options[field].reconciliation.automaticArchivingEnabled
        else fixture.options[field].reconciliation.automaticArchivingEnabled=state
        assert.throws(()=>publicationPlan(fixture.options),/Arquivamento automático não habilitado previamente/)
    }
    const fixture=transitionFixture()
    fixture.options.beforeHistory.reconciliation.automaticArchivingEnabled=false
    fixture.options.history.reconciliation.automaticArchivingEnabled=true
    assert.throws(()=>publicationPlan(fixture.options),/não habilitado previamente/)
    const restoration=transitionFixture('restore')
    delete restoration.options.beforeHistory.reconciliation
    delete restoration.options.history.reconciliation
    assert.equal(publicationPlan(restoration.options).restoredProducts.length,1)
})

test('publicação de retirada exige identidade anterior e memória temporal suficiente',()=>{
    const mutations=[
        fixture=>{delete fixture.options.beforeHistory.sourceIdentities},
        fixture=>{fixture.options.beforeHistory.sourceIdentities.identities[1].sourceIdentityStatus='legacy-unresolved'},
        fixture=>{fixture.options.beforeHistory.sourceIdentities.identities[1].allowAutomaticArchive=false},
        fixture=>{fixture.options.beforeHistory.sourceIdentities.identities[1].establishedAt='2026-11-29T10:00:00Z'},
        fixture=>{fixture.options.history.sourceIdentities.archivedIdentities[0].establishedRun='outro-bootstrap'},
        fixture=>{fixture.options.history.sourceIdentities.archivedIdentities[0].missingRuns=1},
        fixture=>{fixture.options.history.sourceIdentities.archivedIdentities[0].requiredMissingRuns=1},
        fixture=>{fixture.options.history.sourceIdentities.archivedIdentities[0].lastMissingRun='outro-run'},
        fixture=>{fixture.options.history.sourceIdentities.archivedIdentities[0].lastMissingPeriod='2026-11-20'},
        fixture=>{fixture.options.history.sourceIdentities.archivedIdentities[0].missingSince='2026-11-29T09:00:00Z'},
        fixture=>{fixture.options.history.sourceIdentities.archivedIdentities[0].sourceImages=[]},
    ]
    for(const mutate of mutations){
        const fixture=transitionFixture();mutate(fixture)
        assert.throws(()=>publicationPlan(fixture.options),/identidade|Identidade|execuç|ausên|ausen|temporal|cautela|referênc|fingerprint/i)
    }
    const oneRun=transitionFixture()
    for(const state of [oneRun.options.beforeHistory.sourceIdentities.identities[1],oneRun.options.history.sourceIdentities.archivedIdentities[0]]){
        state.requiredMissingRuns=1;state.missingRuns=0;state.missingSince=null;state.lastMissingRun=null;state.lastMissingPeriod=null
    }
    const current=oneRun.options.history.sourceIdentities.archivedIdentities[0]
    Object.assign(current,{missingRuns:1,missingSince:'2026-11-29T09:00:00Z',lastMissingRun:'leitura-1',lastMissingPeriod:'2026-11-27'})
    assert.throws(()=>publicationPlan(oneRun.options),/presença confirmada anteriormente/)
    Object.assign(oneRun.options.beforeHistory.sourceIdentities.identities[1],{lastSeenAt:'2026-11-27T12:00:00Z',lastSeenRun:'sexta-confirmada'})
    assert.equal(publicationPlan(oneRun.options).archivedProducts.length,1)
})

test('arquivamento não permite alterar snapshot, preço ou deep link histórico',()=>{
    for(const mutation of [record=>{record.snapshot.precoRegular=99},record=>{record.snapshot.imagem='assets/imagens/produtos/trocada.jpg'},record=>{record.snapshot.slug='link-trocado';record.publicSlug='link-trocado'}]){
        const fixture=transitionFixture();mutation(fixture.options.history.products[1]);assert.throws(()=>publicationPlan(fixture.options))
    }
})

test('publicação rejeita arquivamento sem âncora e intervalo histórico comprovados',()=>{
    const mutations=[
        record=>{delete record.archiveEvidence.sourceSafety},
        record=>{record.archiveEvidence.sourceSafety.stable=false},
        record=>{record.archiveEvidence.sourceSafety.anchors.pop()},
        record=>{record.archiveEvidence.sourceSafety.anchors[1].recognized=false},
        record=>{record.archiveEvidence.sourceSafety.anchors[1].anchorUsed='outra'},
        record=>{record.archiveEvidence.sourceSafety.anchors[1].frontier=1},
        record=>{record.archiveEvidence.sourceSafety.anchors[1].confidence='insuficiente'},
        record=>{record.archiveEvidence.sourceSafety.expectedRange.minimum=3},
        record=>{record.archiveEvidence.sourceSafety.expectedRange.maximum=1},
        record=>{delete record.archiveEvidence.readings[1].sourceCount},
    ]
    for(const mutation of mutations){
        const fixture=transitionFixture();mutation(fixture.options.history.products[1])
        assert.throws(()=>publicationPlan(fixture.options),/âncora|fronteiras|intervalo histórico/)
    }
    const fallback=transitionFixture()
    for(const anchor of fallback.options.history.products[1].archiveEvidence.sourceSafety.anchors)anchor.confidence='alta-com-fallback'
    assert.equal(publicationPlan(fallback.options).archivedProducts.length,1)
})

test('restauração exige snapshot anterior comprovado e proíbe sobrescrever imagem',()=>{
    const fixture=transitionFixture('restore')
    assert.throws(()=>publicationPlan({...fixture.options,beforeHistory:undefined}),/histórico anterior/)
    assert.throws(()=>publicationPlan({...fixture.options,trackedPaths:fixture.options.trackedPaths.filter(file=>file!==fixture.other.imagem)}),/imagem histórica preservada/)
    assert.throws(()=>publicationPlan({...fixture.options,changedPaths:[...fixture.options.changedPaths,fixture.other.imagem]}),/fora da lista/)
    const changed=structuredClone(fixture.options.history);changed.products[1].evidence.imageSha256='b'.repeat(64)
    assert.throws(()=>publicationPlan({...fixture.options,history:changed}),/Fingerprint principal/)
})

test('arquivo de imagem arquivada e arquivos fora do plano não entram no commit',()=>{
    const fixture=transitionFixture()
    for(const extra of [fixture.other.imagem,'verificacao/diagnostico.json','.github/workflows/atualizar-catalogo.yml'])
        assert.throws(()=>publicationPlan({...fixture.options,changedPaths:[...fixture.options.changedPaths,extra]}),/fora da lista/)
})

test('tombstones precisam corresponder a todos os arquivados do histórico',()=>{
    const fixture=transitionFixture()
    assert.throws(()=>publicationPlan({...fixture.options,afterSource:sourceWithArchives(fixture.after,[])}),/arquivado|tombstone|índice/i)
    const restore=transitionFixture('restore')
    assert.throws(()=>publicationPlan({...restore.options,afterSource:sourceWithArchives(restore.after,restore.beforeTombstones)}),/arquivado|índice/i)
})

test('lançamento e arquivamento válidos são incluídos no mesmo plano atômico',()=>{
    const fixture=transitionFixture()
    const fresh={...product('Vestido Inédito','vestido-inedito.jpg','0013'),identityKey:'codigo:0013',slug:'vestido-inedito'}
    const after=[...fixture.after,fresh]
    const history=structuredClone(fixture.history)
    history.products.push({id:fresh.identityKey,nome:fresh.nome,batchIds:['atual'],blackFridayEligible:true,evidence:{imageSha256:'b'.repeat(64)}})
    history.batches[0].productIds.push(fresh.identityKey)
    const plan=publicationPlan({...fixture.options,history,afterSource:sourceWithArchives(after,fixture.afterTombstones),changedPaths:[...fixture.options.changedPaths,fresh.imagem]})
    assert.equal(plan.newProducts.length,1);assert.equal(plan.archivedProducts.length,1)
    assert.deepEqual(plan.files,['data/catalog-history.json','script.js',fresh.imagem].sort())
})

function observationFixture(){
    const fixture=transitionFixture()
    const products=fixture.before,beforeSource=sourceWithArchives(products,[])
    const beforeHistory=structuredClone(fixture.beforeHistory)
    beforeHistory.reconciliation={automaticArchivingEnabled:false,persistObservations:true}
    for(const record of beforeHistory.products){
        record.evidence.codigoFornecedor=products.find(product=>product.identityKey===record.id).codigoFornecedor
        record.evidence.sourceImageFingerprints=[{sha256:record.evidence.imageSha256,sourceKeys:[]}]
    }
    beforeHistory.sourceIdentities=buildSourceIdentities({products,history:beforeHistory,previous:{version:1,identities:[]},confirmedAt:'2026-11-01T12:00:00Z',runId:'bootstrap-anterior'})
    const archiveProof=fixture.history.products[1].archiveEvidence
    const evidence={at:'2026-11-29T12:00:00Z',runId:archiveProof.readings[0].id,readings:archiveProof.readings,sourceSafety:archiveProof.sourceSafety,
        states:products.map((product,index)=>({id:product.identityKey,state:index===0?'PRESENTE':'AUSENTE_CONFIRMADO'})),previousRun:null}
    const history=structuredClone(beforeHistory)
    history.sourceIdentities=projectIdentityMemory({map:beforeHistory.sourceIdentities,rows:evidence.states.map(row=>({id:row.id,threeState:row.state})),now:new Date(evidence.at),runId:evidence.runId,sourceHealthy:true})
    history.reconciliation.lastObservationEvidence=evidence
    return {beforeHistory,history,products,evidence,options:{beforeSource,afterSource:beforeSource,beforeHistory,history,changedPaths:['data/catalog-history.json'],trackedPaths:['script.js','data/catalog-history.json',...products.map(product=>product.imagem)]}}
}

test('observação saudável e autorizada conserva site e publica somente memória do histórico',()=>{
    const fixture=observationFixture(),plan=publicationPlan(fixture.options)
    assert.equal(plan.observationOnly,true)
    assert.deepEqual(plan.files,['data/catalog-history.json'])
    assert.deepEqual(plan.newProducts,[]);assert.deepEqual(plan.restoredProducts,[]);assert.deepEqual(plan.archivedProducts,[]);assert.deepEqual(plan.imageRecords,[])
    assert.equal(fixture.history.sourceIdentities.identities[1].missingRuns,1)
})

test('observação não pode ser ativada na execução nem modificar byte do site',()=>{
    for(const field of ['beforeHistory','history'])for(const value of [undefined,false]){
        const fixture=observationFixture()
        if(value===undefined)delete fixture.options[field].reconciliation.persistObservations
        else fixture.options[field].reconciliation.persistObservations=value
        assert.throws(()=>publicationPlan(fixture.options),/Persistência de observações não habilitada previamente/)
    }
    const fixture=observationFixture()
    assert.throws(()=>publicationPlan({...fixture.options,afterSource:fixture.options.afterSource+'\n'}),/nenhum byte/)
    for(const extra of ['script.js','verificacao/relatorio.json','.github/workflows/atualizar-catalogo.yml'])
        assert.throws(()=>publicationPlan({...fixture.options,changedPaths:[...fixture.options.changedPaths,extra]}))
})

test('observação exige duas leituras saudáveis, estáveis, com âncora e estados completos',()=>{
    const mutations=[
        fixture=>{delete fixture.evidence.readings},
        fixture=>{fixture.evidence.readings[1].complete=false},
        fixture=>{fixture.evidence.readings[1].imageSignature='outro'},
        fixture=>{fixture.evidence.sourceSafety.anchors[0].recognized=false},
        fixture=>{fixture.evidence.sourceSafety.expectedRange.minimum=4},
        fixture=>{fixture.evidence.states.pop()},
        fixture=>{fixture.evidence.states[1].id=fixture.evidence.states[0].id},
        fixture=>{fixture.evidence.states[1].state='REMOVER'},
        fixture=>{fixture.evidence.states[1].campoNaoAutorizado=true},
        fixture=>{fixture.evidence.cookie='material-interno-injetado'},
        fixture=>{fixture.evidence.readings[1].html='material-interno-injetado'},
        fixture=>{fixture.evidence.sourceSafety.anchors[0].imageUrl='https://example.com/'},
        fixture=>{fixture.evidence.previousRun='execucao-inventada'},
        fixture=>{fixture.beforeHistory.sourceIdentities.identities[1].sourceIdentityStatus='legacy-unresolved'},
    ]
    for(const mutate of mutations){const fixture=observationFixture();mutate(fixture);assert.throws(()=>publicationPlan(fixture.options))}
})

test('observação rejeita alteração protegida ou memória que não resulta dos estados comprovados',()=>{
    const mutations=[
        fixture=>{fixture.history.sourceIdentities.identities[0].references=['outra']},
        fixture=>{fixture.history.sourceIdentities.identities[0].publicName='outro'},
        fixture=>{fixture.history.sourceIdentities.identities[0].allowAutomaticArchive=true},
        fixture=>{fixture.history.sourceIdentities.identities[0].requiredMissingRuns=1},
        fixture=>{fixture.history.sourceIdentities.identities[0].sourceImages=[]},
        fixture=>{fixture.history.sourceIdentities.identities[1].missingRuns=2},
        fixture=>{fixture.history.sourceIdentities.identities[1].missingSince='2026-11-20T12:00:00Z'},
        fixture=>{fixture.history.products[0].nome='outro'},
        fixture=>{fixture.history.source.validation={recognizedProducts:2}},
        fixture=>{fixture.history.reconciliation.automaticArchivingEnabled=true},
    ]
    for(const mutate of mutations){const fixture=observationFixture();mutate(fixture);assert.throws(()=>publicationPlan(fixture.options))}
})

test('observação pode aprender fingerprint confirmado mantendo dados e cautela existentes',()=>{
    const fixture=observationFixture(),known=fixture.beforeHistory.sourceIdentities.identities[0]
    const image={sha256:'b'.repeat(64),role:'source',provenance:'two-read-global:'+fixture.evidence.runId}
    fixture.evidence.states[0].confirmedSourceImages=[image]
    fixture.history.sourceIdentities=projectIdentityMemory({map:fixture.beforeHistory.sourceIdentities,rows:fixture.evidence.states.map(row=>({id:row.id,threeState:row.state,confirmedSourceImages:row.confirmedSourceImages})),now:new Date(fixture.evidence.at),runId:fixture.evidence.runId,sourceHealthy:true})
    assert.equal(publicationPlan(fixture.options).observationOnly,true)
    assert.equal(known.sourceImages.length,1);assert.equal(fixture.history.sourceIdentities.identities[0].sourceImages.length,2)
    fixture.evidence.states[1].confirmedSourceImages=[image]
    assert.throws(()=>publicationPlan(fixture.options),/presença confirmada/)
})

test('observações de semanas consecutivas acumulam ausência sem alterar ou retirar produtos',()=>{
    const fixture=observationFixture()
    const observe=(beforeHistory,date,runId)=>{
        const history=structuredClone(beforeHistory),at=date+'T12:00:00Z'
        const evidence=structuredClone(fixture.evidence)
        Object.assign(evidence,{at,runId,previousRun:beforeHistory.reconciliation.lastObservationEvidence.runId})
        evidence.readings=evidence.readings.map((read,index)=>({...read,id:index===0?runId:runId+'-segunda',startedAt:date+'T10:00:00Z',completedAt:date+'T10:01:00Z'}))
        history.sourceIdentities=projectIdentityMemory({map:beforeHistory.sourceIdentities,rows:evidence.states.map(row=>({id:row.id,threeState:row.state})),now:new Date(at),runId,sourceHealthy:true})
        history.reconciliation.lastObservationEvidence=evidence
        assert.equal(publicationPlan({...fixture.options,beforeHistory,history}).observationOnly,true)
        return history
    }
    const sameWeek=observe(fixture.history,'2026-11-30','manual-mesmo-periodo')
    assert.equal(sameWeek.sourceIdentities.identities[1].missingRuns,1)
    const nextWeek=observe(sameWeek,'2026-12-04','sexta-seguinte')
    assert.equal(nextWeek.sourceIdentities.identities[1].missingRuns,2)
    assert.equal(nextWeek.sourceIdentities.identities[1].missingSince,'2026-11-29T12:00:00.000Z')
    assert.equal(nextWeek.products.length,fixture.products.length)
    assert.deepEqual(nextWeek.products,fixture.beforeHistory.products)
})

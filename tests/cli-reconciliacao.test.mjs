import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import {buildManualReviewReport,compactReport,formatSummary,runCLI,sanitizePublic,writeReconciliationArtifacts} from '../scripts/atualizar-catalogo.mjs'

const signedURL='https://sites.google.com/sitesv-images-rt/assinatura-sintetica?token=segredo-sintetico'
const localPath='C:/Users/pessoa/projeto/diagnostico.json'
function report(){
    return {changed:false,dryRun:true,data:'2026-11-30T12:00:00Z',anterior:411,total:411,novos:0,novidades:29,blackFriday:275,entregaRapida:15,precosConfirmados:304,consultarPreco:107,
        nomes:[],lotesNovidades:[{id:'atual',nome:'Coleção atual'}],imagens:[],testes:['Dados preservados'],mensagem:'Diagnóstico concluído.',
        revisoes:[{nome:'Conjunto Pamela',motivo:'Revisão visual necessária'}],
        reconciliacao:{counts:{present:100,absentPublic:1,archiveCandidates:0,ambiguous:2},safety:{safeToArchive:false,stable:true,readings:[]},archiveBlockedReasons:['fonte-parcial-ou-parsing-incompleto']}}
}
const privatePattern=/segredo-sintetico|assinatura-sintetica|supplierPriceCents|precoBase|23990|C:[\\/]Users[\\/]|https?:\/\//iu

test('resumo compacto conserva contagens e remove dados internos inclusive em estruturas aninhadas',()=>{
    const input=report()
    input.supplierPriceCents=23990
    input.revisoes[0].supplierPriceCents=23990
    input.revisoes[0].nested={precoBase:23990,imageUrl:signedURL,detalhe:signedURL}
    input.revisoes[0].preco=23990
    input.revisoes[0].caminho=localPath
    input.reconciliacao.sourceRows=[{supplierPriceCents:23990,imageUrl:signedURL}]
    const output=compactReport(input),serialized=JSON.stringify(output)
    assert.equal(output.total,411);assert.equal(output.reconciliacao.counts.absentPublic,1)
    assert.equal(output.revisoes[0].nome,'Conjunto Pamela')
    assert.ok(!Object.hasOwn(output.revisoes[0],'preco'))
    assert.ok(!privatePattern.test(serialized))
    assert.ok(!privatePattern.test(JSON.stringify(sanitizePublic({nested:[{supplierPriceCents:23990,url:signedURL,local:localPath}]}))))
    assert.equal(input.revisoes[0].supplierPriceCents,23990)
})

test('mensagens e resumo do Actions não expõem custos, URLs assinadas ou caminhos locais',()=>{
    const input=report()
    input.mensagem='precoBase: 23990; '+signedURL
    input.revisoes[0].motivo='Falha em '+localPath
    input.nomes=[signedURL]
    assert.ok(!privatePattern.test(JSON.stringify(compactReport(input))))
    assert.ok(!privatePattern.test(formatSummary(input)))
    input.mensagem='O preço do fornecedor é R$ 23990.'
    assert.ok(!privatePattern.test(formatSummary(input)))
    assert.match(formatSummary(report()),/Produtos antes: 411/)
})

test('CLI de dry-run usa saída segura e não grava materiais locais no Actions',async()=>{
    const input=report();input.revisoes[0].detalhe=signedURL
    const stdout=[],stderr=[]
    const status=await runCLI({args:['--dry-run'],env:{GITHUB_ACTIONS:'true'},runUpdate:async options=>{assert.equal(options.dryRun,true);return input},stdout:value=>stdout.push(value),stderr:value=>stderr.push(value)})
    assert.equal(status,0);assert.equal(stderr.length,0);assert.equal(stdout.length,1)
    const output=JSON.parse(stdout[0]);assert.equal(output.total,411)
    assert.ok(!Object.hasOwn(output,'relatorioReconciliacaoPath'))
    assert.ok(!privatePattern.test(stdout[0]))
})

test('erros operacionais e diagnóstico de fronteira também passam pela sanitização pública',async()=>{
    const stdout=[],stderr=[]
    const error=new Error('precoBase 23990; '+signedURL);error.report=report();error.report.mensagem=error.message
    const status=await runCLI({args:['--dry-run'],env:{GITHUB_ACTIONS:'true'},runUpdate:async()=>{throw error},stdout:value=>stdout.push(value),stderr:value=>stderr.push(value)})
    assert.equal(status,1);assert.ok(!privatePattern.test([...stdout,...stderr].join('\n')))
    const diagnosis=[]
    const result=await runCLI({args:['--diagnostico-fronteira'],env:{GITHUB_ACTIONS:'true'},runDiagnosis:async()=>({report:{counts:{total:495},frontier:{accepted:false},erro:signedURL,conclusao:localPath},reportPath:'verificacao/diagnostico.json'}),stdout:value=>diagnosis.push(value),stderr:value=>stderr.push(value)})
    assert.equal(result,1);assert.ok(!privatePattern.test(diagnosis.join('\n')))
})

test('falha da guarda grava relatório persistente com os números da decisão',async()=>{
    await fs.mkdir('verificacao',{recursive:true})
    const directory=await fs.mkdtemp(path.join('verificacao','observabilidade-'))
    const error=new Error('Queda suspeita na quantidade reconhecida; revisão necessária.')
    error.report={...report(),quantityGuard:{baselineExpected:507,authorizedLoss:11,minimumSafe:496,recognized:495,difference:-1,decision:'block',reason:error.message}}
    const stdout=[],stderr=[]
    try {
        const status=await runCLI({args:['--dry-run'],env:{GITHUB_ACTIONS:'true',CATALOG_REPORT_DIR:directory},runUpdate:async()=>{throw error},stdout:value=>stdout.push(value),stderr:value=>stderr.push(value)})
        assert.equal(status,1)
        const saved=JSON.parse(await fs.readFile(path.join(directory,'relatorio-falha.json'),'utf8'))
        assert.deepEqual(saved.quantityGuard,error.report.quantityGuard)
        assert.match(stderr.join('\n'),/baseline=507; perda autorizada=11; mínimo seguro=496; reconhecidos=495; diferença=-1; decisão=block/u)
    } finally { await fs.rm(directory,{recursive:true,force:true}) }
})

function identityReport(){
    const value=report()
    Object.assign(value.reconciliacao,{matchingVersion:2,automaticArchivingEnabled:false,
        identityCounts:{strong:170,legacyResolved:200,legacyUnresolved:41},
        counts:{publicBefore:411,present:360,publicAmbiguous:51,confirmedAbsent:0,sourceGroups:402,sourceRelevantGroups:360,sourceUnrelatedGroups:30,sourceUnresolvedGroups:12,missingSource:2,archiveCandidates:0,ambiguous:63},
        ambiguityBreakdown:{public:{'homônimo':12,'imagem mudou':1,'produto legado':38},source:{'fotografias adicionais':4,'dados insuficientes':8}},
        identityCoverage:[{id:'produto-interno',supplierPriceCents:23990,imageUrl:signedURL}],
        sourceGroups:[{id:'grupo-1',nome:'Vestido Exemplo',categoria:'Vestidos',positions:[1],status:'correto',classification:'fotografia-principal',relevant:true,productIds:['produto-interno']}],
        publicRows:[{id:'produto-interno',nome:'Vestido Exemplo',categoria:'Vestidos',status:'correto',threeState:'PRESENTE',sourceIdentityStatus:'strong',lastSeenAt:'2026-11-30T12:00:00Z',lastSeenRun:'semana-1',missingSince:null,missingRuns:0,requiredMissingRuns:2}],
        previousUnmatched:[{id:'legado-1',nome:'Vestido Legado',threeState:'AMBIGUO',reason:'produto legado'}]})
    return value
}

test('relatório de identidade distingue cobertura, estados e relevância sem expor o mapa bruto',()=>{
    const input=identityReport(),output=compactReport(input),summary=formatSummary(input)
    assert.deepEqual(output.reconciliacao.identityCounts,{strong:170,legacyResolved:200,legacyUnresolved:41})
    assert.equal(output.reconciliacao.matchingVersion,2)
    assert.equal(output.reconciliacao.automaticArchivingEnabled,false)
    assert.equal(output.reconciliacao.counts.publicAmbiguous,51)
    assert.equal(output.reconciliacao.counts.sourceUnrelatedGroups,30)
    assert.ok(!Object.hasOwn(output.reconciliacao,'identityCoverage'))
    assert.ok(!Object.hasOwn(output.reconciliacao,'sourceGroups'))
    assert.ok(!privatePattern.test(JSON.stringify(output)))
    assert.match(summary,/Identidades fortes: 170; legadas\/resolvidas: 200; legacy-unresolved: 41/)
    assert.match(summary,/presentes 360; ambíguos 51; ausentes confirmados 0/)
    assert.match(summary,/não relacionados 30/)
    assert.match(summary,/Arquivamento automático: desabilitado/)
})

test('artefatos novos ficam na pasta ignorada e conservam classificação e memória temporal',async()=>{
    const parent=path.resolve('verificacao/testes-cli-identidades')
    await fs.mkdir(parent,{recursive:true})
    const projectRoot=await fs.mkdtemp(path.join(parent,'relatorio-'))
    const result=await writeReconciliationArtifacts(identityReport(),{projectRoot,env:{},now:new Date('2026-11-30T12:00:00Z')})
    assert.ok(result.directory.startsWith('verificacao/identidades-2026-11-30/dry-run-'))
    const folder=path.join(projectRoot,result.directory),markdown=await fs.readFile(path.join(projectRoot,result.markdown),'utf8')
    assert.match(markdown,/30 produtos anteriormente sem correspondência/)
    assert.match(markdown,/Vestido Legado/)
    assert.match(markdown,/homônimo \| 12/)
    assert.match(markdown,/identidade, saúde da fonte e evidência/)
    const rows=await fs.readFile(path.join(folder,'catalogo-publico.csv'),'utf8')
    assert.match(rows,/'?"lastSeenAt"/)
    assert.match(rows,/"missingRuns"/)
    assert.match(rows,/"PRESENTE"/)
    assert.match(rows,/"semana-1"/)
    assert.ok((await fs.readFile(path.join(folder,'grupos-fonte.csv'),'utf8')).includes('fotografia-principal'))
    assert.ok((await fs.readFile(path.join(folder,'trinta-anteriores.csv'),'utf8')).includes('AMBIGUO'))
})

test('mapa e evidências nunca são gravados pelo CLI no Actions e destino local não escapa de verificacao',async()=>{
    assert.equal(await writeReconciliationArtifacts(identityReport(),{projectRoot:process.cwd(),env:{GITHUB_ACTIONS:'true'}}),null)
    await assert.rejects(()=>writeReconciliationArtifacts(identityReport(),{projectRoot:process.cwd(),env:{CATALOG_REPORT_DIR:'fora-da-verificacao'}}),/dentro de verificacao/)
})

function manualInput(overrides={}) {
    return {decision:'revisao_manual',dryRun:true,changed:false,data:'2026-12-18T14:00:00Z',ocorrenciasFonte:496,
        reconciliacao:{counts:{sourceOccurrencesSecond:496},sourceRows:[],publicRows:[],absentPublic:[],proposedArchiveCandidates:[],ambiguous:[],homonyms:[],safety:{expectedRange:{minimum:496}}},...overrides}
}

test('relatorio manual cobre sem alteracoes, novos, ausentes, preco e duplicidades',()=>{
    const input=manualInput({alteracoesPreco:[{id:'p1',precoAtual:100,precoFonte:120}],reconciliacao:{counts:{sourceOccurrencesSecond:496},sourceRows:[{sourceKey:'novo-1',nome:'Blusa Nova',categoria:'Blusas',precoRegular:9900,status:'correto'}],publicRows:[{id:'p1',nome:'Vestido Atual',categoria:'Vestidos',precoRegular:100,status:'correto'},{id:'p2',nome:'Vestido Ausente',categoria:'Vestidos',precoRegular:200,status:'ausente-na-fonte',confirmed:true}],absentPublic:[{id:'p2',nome:'Vestido Ausente'}],proposedArchiveCandidates:[{id:'p2'}],ambiguous:[{id:'p3',nome:'Possivel Duplicidade',status:'ambig',reason:'homonimo'}],homonyms:[{nome:'Possivel Duplicidade',productIds:['p3','p4']}],safety:{expectedRange:{minimum:496}}}})
    const output=buildManualReviewReport(input)
    assert.equal(output.decision,'revisao_manual');assert.equal(output.produtosNovos.length,1);assert.equal(output.produtosAusentes.length,1)
    assert.equal(output.alteracoesPreco.length,1);assert.equal(output.possiveisDuplicidades.length,1);assert.ok(output.produtos.some(row=>row.situacao==='novo_na_fonte'))
})

test('relatorio manual lista tamanhos, mostra a baseline e nao chama de zero o que nao verificou',async()=>{
    const parent=path.resolve('verificacao/testes-relatorio-manual');await fs.mkdir(parent,{recursive:true});const projectRoot=await fs.mkdtemp(path.join(parent,'caso-'))
    const ler=async extra=>{const result=await writeReconciliationArtifacts(manualInput(extra),{projectRoot,env:{CATALOG_REPORT_DIR:'verificacao/relatorios'}});return fs.readFile(path.join(projectRoot,result.manualMarkdown),'utf8')}
    try {
        const cheio=await ler({quantityGuard:{baselineExpected:494,minimumSafe:483},alteracoesTamanho:[{id:'p1',nome:'Vestido Atual',opcao:'Variação 1',tamanhosLoja:['P','M'],tamanhosFonte:['P'],saem:['M'],entram:[]}]})
        assert.match(cheio,/Alteracoes de tamanho: 1/u);assert.match(cheio,/\| Vestido Atual \| Variação 1 \| P, M \| P \| M \|  \|/u);assert.match(cheio,/Baseline usada: 494 .*483/u)
        const vazio=await ler({alteracoesTamanho:[]});assert.match(vazio,/Alteracoes de tamanho: 0/u);assert.match(vazio,/Alteracoes de preco: nao verificado/u);assert.match(vazio,/Alteracoes de imagem: nao verificado/u)
        assert.match(await ler({}),/Alteracoes de tamanho: nao verificado/u);assert.doesNotMatch(cheio+vazio,/object Object/u)
    } finally {await fs.rm(projectRoot,{recursive:true,force:true})}
})

test('relatorio manual bloqueia quantidade baixa e falha de coleta',()=>{
    const errorReport=manualInput({quantityGuard:{baselineExpected:507,authorizedLoss:11,minimumSafe:496,recognized:495,difference:-1,decision:'block'},fonteProblemas:[{code:'FETCH_FAILED'}]})
    const output=buildManualReviewReport(errorReport)
    assert.equal(output.decision,'revisao_manual');assert.equal(output.quantidadeReconhecida,496);assert.equal(errorReport.quantityGuard.decision,'block')
    assert.equal(errorReport.changed,false);assert.equal(errorReport.commitNecessario,undefined)
})

test('artefatos manuais sao JSON, CSV e Markdown e nao alteram o catalogo',async()=>{
    const parent=path.resolve('verificacao/testes-relatorio-manual');await fs.mkdir(parent,{recursive:true});const projectRoot=await fs.mkdtemp(path.join(parent,'caso-'))
    const before='catalogo-original';await fs.writeFile(path.join(projectRoot,'catalogo.txt'),before)
    try {
        const result=await writeReconciliationArtifacts(manualInput(),{projectRoot,env:{CATALOG_REPORT_DIR:'verificacao/relatorios/atualizador'},now:new Date('2026-12-18T14:00:00Z')})
        assert.ok(result.manualJSON.endsWith('relatorio-manual.json'));assert.ok(result.manualCSV.endsWith('relatorio-manual.csv'));assert.ok(result.manualMarkdown.endsWith('relatorio-manual.md'))
        assert.match(await fs.readFile(path.join(projectRoot,result.manualJSON),'utf8'),/revisao_manual/)
        assert.match(await fs.readFile(path.join(projectRoot,result.manualCSV),'utf8'),/nome/)
        assert.equal(await fs.readFile(path.join(projectRoot,'catalogo.txt'),'utf8'),before)
    } finally { await fs.rm(parent,{recursive:true,force:true}) }
})

test('workflow preserva a sexta-feira e bloqueia toda publicacao automatica',async()=>{
    const workflow=await fs.readFile('.github/workflows/atualizar-catalogo.yml','utf8')
    assert.match(workflow,/5 14,16,18 \* \* 5/);assert.match(workflow,/workflow_dispatch/);assert.match(workflow,/--dry-run/)
    assert.doesNotMatch(workflow,/CATALOG_PUBLISH_ALLOWED/);assert.doesNotMatch(workflow,/node scripts\/catalogo\/publicar\.mjs --publish/);assert.doesNotMatch(workflow,/contents: write/)
    assert.equal((workflow.match(/if: false/g)||[]).length,3)
})

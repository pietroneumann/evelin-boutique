import fs from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {executeUpdate} from './catalogo/atualizador.mjs'
import {diagnoseCatalog} from './catalogo/diagnostico.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const internalField=/^(?:precoBase\w*|precoFornecedor\w*|supplierPrice\w*|supplierCost\w*|custo\w*|token|signature|credential|secret|password|authorization|imageUrl|imageURLs|imageUrls)$/iu
const internalText=/(?:pre[cç]o[\s_-]*base|fornecedor|supplier[\s_-]*(?:price|cost)|custo|(?:x-goog|x-amz)-|[?&](?:token|signature|credential|secret|expires|resourcekey)=)/iu
export function publicText(value) {
    const text=String(value)
    if(internalText.test(text))return '[Informação interna omitida]'
    return text.replace(/https?:\/\/[^\s<>"']+/giu,'[URL omitida]').replace(/C:[\\/]Users[\\/][^\r\n<>"']+/giu,'[caminho local omitido]')
}
export function sanitizePublic(value) {
    if(typeof value==='string')return publicText(value)
    if(Array.isArray(value))return value.map(sanitizePublic)
    if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).filter(([key])=>!internalField.test(key)).map(([key,item])=>[key,sanitizePublic(item)]))
    return value
}
const escape = value => publicText(value).replace(/[<>\[\]`*_|\\]/g, char => '\\' + char).replace(/[\r\n]/g, ' ')

export function formatSummary(report) {
    const reconciliation=report.reconciliacao, counts=reconciliation?.counts || {}
    const identities=reconciliation?.identityCounts || {}
    const identitySummary=reconciliation?.matchingVersion===2?[
        `- Identidades fortes: ${identities.strong ?? 'não calculado'}; legadas/resolvidas: ${identities.legacyResolved ?? 'não calculado'}; legacy-unresolved: ${identities.legacyUnresolved ?? 'não calculado'}.`,
        `- Estados públicos: presentes ${counts.present ?? 'não calculado'}; ambíguos ${counts.publicAmbiguous ?? 'não calculado'}; ausentes confirmados ${counts.confirmedAbsent ?? 'não calculado'}.`,
        `- Grupos da fonte: ${counts.sourceGroups ?? 'não calculado'}; relevantes ${counts.sourceRelevantGroups ?? 'não calculado'}; não relacionados ${counts.sourceUnrelatedGroups ?? 'não calculado'}; sem classificação suficiente ${counts.sourceUnresolvedGroups ?? 'não calculado'}.`,
        `- Arquivamento automático: ${reconciliation.automaticArchivingEnabled===true ? 'habilitado explicitamente' : 'desabilitado; diagnóstico sem autorização de retirada'}.`,
    ]:[]
    const lines = ['## Atualização do catálogo', '', escape(report.mensagem || 'Validações concluídas.'), '',
        `- Data: ${escape(report.data || new Date().toISOString())}`,
        ...(report.quarentena?.active?[`- Estado: ${escape(report.status)}; ambiguidades críticas: ${report.criticalAmbiguities}; grupos em quarentena: ${report.quarantinedGroups}.`,`- Identidades bloqueadas: ${report.quarentena.productIds.length}; ocorrências bloqueadas: ${report.quarentena.sourceKeys.length}; operações destrutivas e restaurações desabilitadas neste ciclo.`]:[]),
        `- Produtos antes: ${report.anterior ?? report.antes ?? counts.publicBefore ?? 'não calculado'}; produtos depois: ${report.total ?? 'não calculado'}.`,
        ...identitySummary,
        `- Novos produtos: ${report.novos || 0}; variantes novas: ${report.variantesNovas || 0}; reutilizados: ${report.reutilizados || 0}.`,
        `- Restaurados: ${report.restaurados || 0}; arquivados: ${report.arquivados || 0}.`,
        `- Produtos presentes na fonte: ${counts.present ?? 'não calculado'}.`,
        `- Produtos públicos sem correspondência na fonte: ${counts.absentPublic ?? 'não calculado'}; ausências confirmadas: ${counts.confirmedAbsent ?? reconciliation?.absentPublic?.filter(row=>row.confirmed).length ?? 'não calculado'}.`,
        `- Produtos candidatos a arquivamento: ${counts.archiveCandidates ?? 'não calculado'}; propostas ainda não elegíveis: ${reconciliation?.proposedArchiveCandidates?.filter(row=>row.confirmed!==true).length ?? 'não calculado'}.`,
        `- Variantes faltantes: ${counts.missingVariants ?? 'não calculado'}; produtos/variantes sem cadastro: ${counts.missingSource ?? 'não calculado'}; restauráveis: ${counts.restoreCandidates ?? 'não calculado'}.`,
        `- Ambiguidades: ${counts.ambiguous ?? report.revisoes?.length ?? 0}${reconciliation?.matchingVersion===2?' casos de comparação entre cadastros e grupos; os lados podem se sobrepor':''}.`,
        `- Novidades: ${report.novidades}; Black Friday: ${report.blackFriday}; Entrega rápida: ${report.entregaRapida}.`,
        `- Preços confirmados: ${report.precosConfirmados}; Consultar preço: ${report.consultarPreco}.`,
        `- Lote criado: ${escape(report.lote || 'Nenhum')}.`,
        `- Dois lotes recentes: ${(report.lotesNovidades || []).map(b => escape(b.nome)).join('; ')}.`,
        `- Fronteira identificada: ${report.fronteiraIdentificada === true ? 'sim' : 'não'}.`,
        `- Ambiguidades históricas ignoradas para detecção de lançamento: ${report.ambiguidadesHistoricas ?? 'não calculadas sem fronteira segura'}.`,
        `- Candidatos antes da fronteira: ${report.candidatosAntesFronteira ?? 'indeterminado'}.`,
        `- Candidatos novos confirmados: ${report.candidatosNovosConfirmados || 0}; ambíguos: ${report.candidatosNovosAmbiguos ?? 'indeterminado'}.`,
        `- Commit criado: ${report.changed && !report.dryRun ? 'não nesta etapa; aguardando publicação após testes' : 'não; nenhuma mudança enviada'}.`,
        '', '### Produtos novos', ...(report.nomes?.length ? report.nomes.map(n => '- ' + escape(n)) : ['Nenhum.']),
        '', '### Produtos restaurados', ...(report.nomesRestaurados?.length ? report.nomesRestaurados.map(n=>'- '+escape(typeof n==='string'?n:n.nome||n.id)) : ['Nenhum.']),
        '', '### Produtos arquivados', ...(report.nomesArquivados?.length ? report.nomesArquivados.map(n=>'- '+escape(typeof n==='string'?n:n.nome||n.id)) : ['Nenhum.']),
        '', '### Imagens finais', ...(report.imagens?.length ? report.imagens.map(n => '- ' + escape(n)) : ['Nenhuma.']),
        '', '### Validações', ...(report.testes || []).map(n => '- ' + escape(n)),
        ...(reconciliation?.safety?.safeToArchive===false ? ['', '### Proteção de arquivamento', 'Arquivamento bloqueado. As ausências não confirmadas são somente diagnóstico; nenhuma retirada é autorizada por esta contagem.', ...(reconciliation.archiveBlockedReasons || []).map(reason=>'- '+escape(reason))] : []),
        '', '### Revisão necessária', ...(report.revisoes?.length ? ['Há candidatos não importados. A ausência de adições não significa ausência de pendências.', ...report.revisoes.map(r => '- ' + escape(r.nome) + ': ' + escape(r.motivo))] : ['Nenhuma.']), '']
    lines.splice(2,0,'- Decisao do sistema: `revisao_manual`.')
    return lines.join('\n')
}

async function summary(report,env) {
    if(env.GITHUB_STEP_SUMMARY) await fs.appendFile(env.GITHUB_STEP_SUMMARY,formatSummary(report))
}

const publicFields=new Set(['decision','changed','dryRun','data','anterior','antes','novos','total','novidades','blackFriday','entregaRapida','precosConfirmados','consultarPreco','nomes','lote','lotesNovidades','imagens','revisoes','ocorrenciasFonte','gruposJaConhecidos','testes','mensagem','fronteiraIdentificada','fronteira','ancoraUtilizada','fallbackUtilizado','scoreFronteira','confiancaFronteira','novosLotes','commitNecessario','ambiguidadesHistoricas','candidatosAntesFronteira','candidatosNovosConfirmados','candidatosNovosAmbiguos','leiturasFonte','variantesNovas','reutilizados','restaurados','arquivados','nomesRestaurados','nomesArquivados','validacao','quantityGuard'])
const pick=(value,keys)=>Object.fromEntries(keys.filter(key=>value?.[key]!==undefined).map(key=>[key,value[key]]))

/** Somente contagens e segurança vão ao stdout/Actions; listas completas ficam locais. */
export function compactReport(report,artifacts=null) {
    const output=Object.fromEntries(Object.entries(report).filter(([key])=>publicFields.has(key)))
    Object.assign(output,pick(report,['status','criticalAmbiguities','quarantinedGroups','destructiveOperationsAllowed']))
    if(report.quarentena)output.quarentena=pick(report.quarentena,['status','active','criticalAmbiguities','quarantinedGroups','sourceKeys','productIds','fatalReasons','destructiveOperationsAllowed'])
    if(Array.isArray(report.revisoes))output.revisoes=report.revisoes.map(review=>pick(review,['nome','codigo','sourceKeys','motivo','estado']))
    if(Array.isArray(report.lotesNovidades))output.lotesNovidades=report.lotesNovidades.map(batch=>pick(batch,['id','nome']))
    if(report.fonteProblemas) output.fonteProblemas=report.fonteProblemas.map(problem=>pick(problem,['code','blockId','sourceKey']))
    if(report.reconciliacao){
        const reconciliation=report.reconciliacao, safety=reconciliation.safety || {}
        output.reconciliacao={...pick(reconciliation,['matchingVersion','automaticArchivingEnabled']),
            ...(reconciliation.identityCounts?{identityCounts:pick(reconciliation.identityCounts,['strong','legacyResolved','legacyUnresolved'])}:{}),
            counts:reconciliation.counts || {},archiveBlockedReasons:reconciliation.archiveBlockedReasons || [],
            ...(reconciliation.ambiguityBreakdown?{ambiguityBreakdown:reconciliation.ambiguityBreakdown}:{}),
            safety:{...pick(safety,['status','stable','safeToArchive','safeToRestore','massRemovalBlocked','expectedRange','policy','destructiveOperationsAllowed']),
                anchors:(safety.anchors || []).map(anchor=>pick(anchor,['recognized','anchorUsed','frontier','score','confidence'])),
                readings:(safety.readings || []).map(read=>pick(read,['id','index','startedAt','completedAt','httpChromeConsistent','complete','imagesComplete','sourceCount']))}}
    }
    if(artifacts){output.relatorioReconciliacaoPath=artifacts.markdown;output.relatorioReconciliacaoJSON=artifacts.json;output.relatorioManualPath=artifacts.manualMarkdown;output.relatorioManualJSON=artifacts.manualJSON;output.relatorioManualCSV=artifacts.manualCSV}
    return sanitizePublic(output)
}

async function writeFailureReport(report,{projectRoot=root,env=process.env}={}) {
    if(!env.CATALOG_REPORT_DIR)return null
    const verificationRoot=path.resolve(projectRoot,'verificacao')
    const requested=path.resolve(projectRoot,env.CATALOG_REPORT_DIR)
    const relative=path.relative(verificationRoot,requested)
    assert.ok(!path.isAbsolute(relative)&&relative!== '..'&&!relative.startsWith('..'+path.sep),'CATALOG_REPORT_DIR deve ficar dentro de verificacao/.')
    await fs.mkdir(requested,{recursive:true})
    const target=path.join(requested,'relatorio-falha.json')
    await fs.writeFile(target,JSON.stringify(compactReport(report),null,2)+'\n')
    return path.relative(projectRoot,target).split(path.sep).join('/')
}

function csvCell(value) {
    let text=Array.isArray(value)?value.join(', '):value===null||value===undefined?'':typeof value==='object'?JSON.stringify(value):String(value)
    if(/^[=+\-@\t\r]/u.test(text))text="'"+text
    return '"'+text.replaceAll('"','""')+'"'
}

const columns=['id','nome','categoria','position','positions','sourceKeys','slug','status','threeState','sourceIdentityStatus','confidence','confirmed','reason','reasonCategories','classification','relevant','tamanhos','precoRegular','imageSha256','potentialProductIds','productIds','sourceGroupIds','evidence','evidenceDetails','score','lastSeenAt','lastSeenRun','missingSince','missingRuns','requiredMissingRuns','projectedTemporal']
const csv=rows=>'\uFEFF'+[columns.map(csvCell).join(';'),...rows.map(row=>columns.map(key=>csvCell(row[key])).join(';'))].join('\n')+'\n'
const table=rows=>rows.length?['| Nome | Categoria | Posição | Estado | Motivo |','|---|---|---|---|---|',...rows.map(row=>'| '+[row.nome||row.name||row.names?.join(', ')||row.id,row.categoria||row.type,(row.positions || (row.position?[row.position]:[])).join(', '),row.threeState||row.state||row.status,row.reason||row.classification].map(value=>escape(value??'')).join(' | ')+' |')].join('\n'):'Nenhum.'
const countTable=counts=>Object.keys(counts||{}).length?['| Motivo | Quantidade |','|---|---:|',...Object.entries(counts).map(([reason,total])=>'| '+escape(reason)+' | '+escape(total)+' |')].join('\n'):'Nenhum.'

const rowValue=(row,...keys)=>keys.map(key=>row?.[key]).find(value=>value!==undefined&&value!==null)??null
function manualProductRow(row,{situation,recommendation,confidence='media',sourcePrice=null,currentPrice=null}={}) {
    return {nome:rowValue(row,'nome','name','names')??null,identificador:rowValue(row,'id','productId','sourceKey')??null,
        categoria:rowValue(row,'categoria','category','type')??null,precoAtual:currentPrice??rowValue(row,'precoAtual','precoRegular','price')??null,
        precoFonte:sourcePrice??rowValue(row,'precoFonte','precoRegular','supplierPriceCents')??null,
        situacao:situation??rowValue(row,'status','threeState','state')??'nao_confirmada',
        evidencias:rowValue(row,'evidence','searchedEvidence','evidenceDetails','reason')??'Nenhuma evidencia estruturada.',
        recomendacao:recommendation??'Revisar manualmente antes de qualquer alteracao.',nivelConfianca:confidence}
}

/** Relatorio destinado a revisao humana; nunca autoriza mutacao ou publicacao. */
export function buildManualReviewReport(report) {
    const reconciliation=report.reconciliacao||{}, sourceRows=reconciliation.sourceRows||[], publicRows=reconciliation.publicRows||[]
    const ambiguousStatus=row=>/ambig|nao-confirm/iu.test(String(row?.status||row?.threeState||''))
    const sourceByProduct=new Map(sourceRows.flatMap(row=>(row.productIds||[]).map(id=>[id,row])))
    const produtos=[
        ...sourceRows.filter(row=>!row.productIds?.length).map(row=>manualProductRow(row,{situation:ambiguousStatus(row)?'nao_confirmada':'novo_na_fonte',recommendation:'Validar e aprovar manualmente se o produto for incluido.',confidence:ambiguousStatus(row)?'baixa':'media'})),
        ...publicRows.filter(row=>row.status==='ausente-na-fonte'||row.confirmed===false).map(row=>manualProductRow(row,{situation:row.confirmed===false?'ausencia_nao_confirmada':'ausente_na_fonte',recommendation:'Manter no catalogo ate revisao humana; nao arquivar automaticamente.',confidence:row.confirmed===false?'baixa':'media',currentPrice:row.precoRegular})),
        ...(reconciliation.ambiguous||[]).map(row=>manualProductRow(row,{situation:'nao_confirmada',recommendation:'Resolver a ambiguidade manualmente.',confidence:'baixa',sourcePrice:row.precoRegular,currentPrice:row.precoAtual})),
    ]
    for(const row of publicRows.filter(row=>row.status==='correto'||row.status==='restauravel')) {
        const source=sourceByProduct.get(row.id)
        produtos.push(manualProductRow(row,{situation:'existente_confirmado',recommendation:'Nenhuma alteracao automatica; manter para revisao.',confidence:'alta',sourcePrice:source?.precoRegular,currentPrice:row.precoRegular}))
    }
    return {decision:'revisao_manual',data:report.data||new Date().toISOString(),quantidadeReconhecida:report.ocorrenciasFonte??reconciliation.counts?.sourceOccurrencesSecond??null,
        baselineUsada:report.quantityGuard||reconciliation.safety?.expectedRange||null,produtosNovos:sourceRows.filter(row=>!row.productIds?.length),
        produtosAusentes:reconciliation.absentPublic||[],possiveisRemovidos:reconciliation.proposedArchiveCandidates||reconciliation.absentPublic||[],
        alteracoesPreco:report.alteracoesPreco||[],alteracoesTamanho:report.alteracoesTamanho||[],alteracoesImagem:report.alteracoesImagem||[],
        possiveisDuplicidades:reconciliation.homonyms||[],situacaoNaoConfirmada:reconciliation.ambiguous||[],produtos,
        totalReconhecido:report.ocorrenciasFonte??reconciliation.counts?.sourceOccurrencesSecond??null,geradoEm:report.data||new Date().toISOString()}
}

/** Nunca grava fora de verificacao/, nem grava artefatos locais no GitHub Actions. */
export async function writeReconciliationArtifacts(report,{projectRoot=root,env=process.env,now=new Date()}={}) {
    if(!report.reconciliacao||env.GITHUB_ACTIONS==='true'&&!env.CATALOG_REPORT_DIR)return null
    const verificationRoot=path.resolve(projectRoot,'verificacao')
    const requested=env.CATALOG_REPORT_DIR?path.resolve(projectRoot,env.CATALOG_REPORT_DIR):path.join(verificationRoot,report.reconciliacao.matchingVersion===2?'identidades-2026-11-30':'reconciliacao-2026-11-29')
    const relative=path.relative(verificationRoot,requested)
    assert.ok(!path.isAbsolute(relative)&&relative!=='..'&&!relative.startsWith('..'+path.sep),'CATALOG_REPORT_DIR deve ficar dentro de verificacao/.')
    await fs.mkdir(requested,{recursive:true})
    const target=await fs.mkdtemp(path.join(requested,'dry-run-'+now.toISOString().replace(/[:.]/gu,'-')+'-'))
    const reconciliation=report.reconciliacao
    await fs.writeFile(path.join(target,'diagnostico.json'),JSON.stringify(report,null,2)+'\n')
    const lists={faltando:reconciliation.missingSource || [],ausencias:reconciliation.absentPublic || [],ambiguos:reconciliation.ambiguous || [],restauraveis:reconciliation.restoreCandidates || [],'fonte-completa':reconciliation.sourceRows || [],'catalogo-publico':reconciliation.publicRows || []}
    if(reconciliation.matchingVersion===2){
        lists['grupos-fonte']=reconciliation.sourceGroups || []
        lists['trinta-anteriores']=reconciliation.previousUnmatched || []
    }
    for(const [name,rows] of Object.entries(lists))await fs.writeFile(path.join(target,name+'.csv'),csv(rows))
    const markdown=['# Reconciliação local do catálogo','',formatSummary(report),'',
        '## Segurança e interpretação','',
        'Este relatório não autoriza arquivamento. Fonte parcial, identidade ambígua ou retirada anormal bloqueiam alterações; ausências não confirmadas não são prova de retirada pelo fornecedor.',
        ...(reconciliation.matchingVersion===2?[
            '', '## Identidades de origem e memória temporal', '',
            'O mapa persistente distingue identidade forte, legada/resolvida e legacy-unresolved. Não encontrar uma correspondência não prova ausência. Somente identidade previamente confirmada, fonte saudável e duas leituras concordantes permitem AUSENTE_CONFIRMADO. Produtos legacy-unresolved permanecem no site e não podem ser arquivados automaticamente.',
            '', 'Arquivamento automático permanece desabilitado nesta etapa. O orçamento de retirada é somente uma camada adicional: identidade, saúde da fonte e evidência são as proteções principais. Um dry-run não aplica a projeção de lastSeenAt/lastSeenRun/missingSince/missingRuns.',
            '', '## Ambiguidades dos cadastros públicos por motivo', '', countTable(reconciliation.ambiguityBreakdown?.public),
            '', '## Grupos da fonte por motivo', '', countTable(reconciliation.ambiguityBreakdown?.source),
            '', '## Grupos da fonte — relevância e classificação', '', table(lists['grupos-fonte']),
            '', '## Os 30 produtos anteriormente sem correspondência', '', table(lists['trinta-anteriores']),
        ]:[]),
        '', '## Faltando no site', '', table(lists.faltando),
        '', '## Produtos públicos sem correspondência — propostas, não remoções executadas', '', table(lists.ausencias),
        '', '## Ambiguidades — revisão humana', '', table(lists.ambiguos),
        '', '## Restauráveis', '', table(lists.restauraveis),
        '', '## Homônimos e variantes preservados', '',table((reconciliation.homonyms || []).map(row=>({...row,reason:(row.productIds || []).join('; ')}))),
        '', 'Listas completas de ocorrências, identidades, evidências e proteções estão em diagnostico.json e nos CSVs desta pasta. Valores monetários das tabelas são preços públicos; valores da fonte não são enviados ao resumo público.',''].join('\n')
    const manual=buildManualReviewReport(report)
    const manualJSON='relatorio-manual.json',manualCSV='relatorio-manual.csv',manualMarkdown='relatorio-manual.md'
    await fs.writeFile(path.join(target,manualJSON),JSON.stringify(manual,null,2)+'\n')
    const manualColumns=['nome','identificador','categoria','precoAtual','precoFonte','situacao','evidencias','recomendacao','nivelConfianca']
    await fs.writeFile(path.join(target,manualCSV),csv(manual.produtos.map(row=>Object.fromEntries(manualColumns.map(key=>[key,row[key]])))))
    const {baselineUsada:base}=manual, contar=lista=>Array.isArray(lista)?lista.length:'nao verificado'
    const baseline=base?`${base.baselineExpected??base.baseline??'nao calculada'}${base.minimumSafe?` (minimo aceito: ${base.minimumSafe})`:''}`:'nao calculada'
    const tamanhos=manual.alteracoesTamanho.length?['## Alteracoes de tamanho','','Confirme em outra fonte antes de mudar a loja.','','| Nome | Opcao | Na loja | Na fonte | Saiu da fonte | Entrou na fonte |','|---|---|---|---|---|---|',
        ...manual.alteracoesTamanho.map(row=>'| '+[row.nome,row.opcao,row.tamanhosLoja?.join(', '),row.tamanhosFonte?.join(', '),row.saem?.join(', '),row.entram?.join(', ')].map(value=>escape(value??'')).join(' | ')+' |'),'']:[]
    const manualMarkdownText=['# Relatorio semanal - revisao manual','', '- Decisao do sistema: `revisao_manual`.',`- Data/hora da analise: ${escape(manual.geradoEm)}`,`- Quantidade reconhecida: ${escape(manual.quantidadeReconhecida??'nao calculada')}`,`- Baseline usada: ${escape(baseline)}`,'','Nenhuma remocao, arquivamento, alteracao de catalogo ou publicacao e autorizada por este relatorio.','','## Resumo','',`- Produtos novos: ${manual.produtosNovos.length}`,`- Produtos ausentes/possiveis removidos: ${manual.produtosAusentes.length}`,`- Alteracoes de preco: ${contar(report.alteracoesPreco)}`,`- Alteracoes de tamanho: ${contar(report.alteracoesTamanho)}`,`- Alteracoes de imagem: ${contar(report.alteracoesImagem)}`,`- Possiveis duplicidades: ${manual.possiveisDuplicidades.length}`,`- Situacoes nao confirmadas: ${manual.situacaoNaoConfirmada.length}`,'',...tamanhos,'## Produtos','',manual.produtos.length?['| Nome | Identificador | Categoria | Preco atual | Preco fonte | Situacao | Recomendacao | Confianca |','|---|---|---|---:|---:|---|---|---|',...manual.produtos.map(row=>'| '+[row.nome,row.identificador,row.categoria,row.precoAtual,row.precoFonte,row.situacao,row.recomendacao,row.nivelConfianca].map(value=>escape(value??'')).join(' | ')+' |')].join('\n'):'Nenhum produto reconhecido.',''].join('\n')
    await fs.writeFile(path.join(target,manualMarkdown),manualMarkdownText)
    await fs.writeFile(path.join(target,'relatorio.md'),markdown)
    const local=file=>path.relative(projectRoot,path.join(target,file)).split(path.sep).join('/')
    return {directory:path.relative(projectRoot,target).split(path.sep).join('/'),json:local('diagnostico.json'),markdown:local('relatorio.md'),manualJSON:local(manualJSON),manualCSV:local(manualCSV),manualMarkdown:local(manualMarkdown)}
}

export async function runCLI({args=process.argv.slice(2),projectRoot=root,env=process.env,runUpdate=executeUpdate,runDiagnosis=diagnoseCatalog,stdout=value=>console.log(value),stderr=value=>console.error(value)}={}) {
    const flags = args
    try {
    if(flags.some(f => !['--dry-run', '--validate-only', '--diagnostico-fronteira'].includes(f)) || flags.length > 1) throw new Error('Use --dry-run, --validate-only, --diagnostico-fronteira ou nenhum argumento.')
    if(flags.includes('--diagnostico-fronteira')){
        const {report,reportPath}=await runDiagnosis({root:projectRoot})
        const output={modo:report.modo,...report.counts,fronteiraAceita:report.frontier?.accepted??false,confianca:report.frontier?.confidence??report.frontier?.bestAttempt?.confidence??null,ocorrenciasAnteriores:report.ocorrenciasAnteriores??null,nomesDistintos:report.nomesDistintos??null,visiveis:report.visiveis??null,ocultosNoPrefixo:report.ocultosNoPrefixo??null,leiturasEstaveis:report.leituras?.estaveis??false,novoLoteDefinitivo:false,seguroAtivar:false,relatorio:path.relative(projectRoot,reportPath),erro:report.erro||null,conclusao:report.conclusao||null}
        if(env.GITHUB_OUTPUT)await fs.appendFile(env.GITHUB_OUTPUT,'changed=false\n')
        if(env.GITHUB_STEP_SUMMARY)await fs.appendFile(env.GITHUB_STEP_SUMMARY,'\n## Diagnóstico sem cadastro\n\nNenhum lote ou produto é cadastrado por este modo. O relatório detalhado permanece apenas na pasta local ignorada.\n')
        stdout(JSON.stringify(sanitizePublic(output),null,2))
        return report.erro||!report.frontier?.accepted?1:0
    }
    const report = await runUpdate({root:projectRoot, dryRun: flags.includes('--dry-run'), validateOnly: flags.includes('--validate-only')})
    const artifacts=await writeReconciliationArtifacts(report,{projectRoot,env})
    await summary(report,env)
    if(env.GITHUB_OUTPUT) await fs.appendFile(env.GITHUB_OUTPUT, `changed=${Boolean(report.changed && !report.dryRun)}\n`)
    stdout(JSON.stringify(compactReport(report,artifacts),null,2))
    return 0
    } catch(error) {
    if(error.report){
        const failureReport=await writeFailureReport(error.report,{projectRoot,env})
        const artifacts=await writeReconciliationArtifacts(error.report,{projectRoot,env})
        await summary(error.report,env)
        const output=compactReport(error.report,artifacts)
        if(failureReport)output.relatorioFalhaPath=failureReport
        stdout(JSON.stringify(output,null,2))
    }
    if(env.GITHUB_OUTPUT) await fs.appendFile(env.GITHUB_OUTPUT, 'changed=false\n')
    if(error.report?.quantityGuard){
        const guard=error.report.quantityGuard
        const line=`Guarda de quantidade: baseline=${guard.baselineExpected}; perda autorizada=${guard.authorizedLoss}; mínimo seguro=${guard.minimumSafe}; reconhecidos=${guard.recognized}; diferença=${guard.difference}; decisão=${guard.decision}; motivo=${guard.reason}`
        stderr(line)
        if(env.GITHUB_STEP_SUMMARY) await fs.appendFile(env.GITHUB_STEP_SUMMARY,'\n## Guarda de quantidade\n\n'+escape(line)+'\n')
    }
    if(env.GITHUB_STEP_SUMMARY) await fs.appendFile(env.GITHUB_STEP_SUMMARY, '\n## Atualização interrompida\n\nRevisão necessária: ' + escape(error.message) + '\nNenhum commit/push foi autorizado pelo atualizador.\n')
    stderr('Atualização interrompida: ' + publicText(error.message))
    return 1
    }
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))process.exitCode=await runCLI()

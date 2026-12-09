import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import {executeUpdate} from '../scripts/catalogo/atualizador.mjs'
import {parseCatalogo} from '../scripts/catalogo/fonte.mjs'
import {SOURCE_URL,digest,readSite,validateProducts} from '../scripts/catalogo/model.mjs'
import {createAnchor} from '../scripts/catalogo/fronteira.mjs'
import {buildSourceIdentities} from '../scripts/catalogo/identidades.mjs'
import {buildQuarantine,assertIndependent,assertQuarantinePreserved} from '../scripts/catalogo/quarentena.mjs'
import {runCLI} from '../scripts/atualizar-catalogo.mjs'
import {readVerifiedCatalog} from '../scripts/catalogo/diagnostico.mjs'
const now=new Date('2026-12-07T20:00:00Z')
async function fixture({archiveBody=false}={}){
 await fs.mkdir('verificacao/testes-quarentena',{recursive:true});const root=await fs.mkdtemp(path.resolve('verificacao/testes-quarentena/caso-'))
 await fs.mkdir(root+'/assets/imagens/produtos',{recursive:true});await fs.mkdir(root+'/data')
 const names=['Vestido Ancora A','Vestido Ancora B','Vestido Ancora C','Conjunto Telma','Body Tamires','Vestido Independente']
 const all=names.map((nome,i)=>({identityKey:'id-'+i,slug:'peca-'+i,nome,categoria:i===3?'Conjuntos':i===4?'Outros':'Vestidos',codigoFornecedor:i===3||i===4?null:String(1000+i),preco:null,precoRegular:190,precoBlackFriday:null,tamanhos:['P','M'],cores:null,novidade:i<3,blackFriday:false,disponivel:true,entregaRapida:false,imagem:'assets/imagens/produtos/peca-'+i+'.png'}))
 const bytes=new Map(),url=p=>'https://lh3.googleusercontent.com/foto-'+p.identityKey+'=w1280'
 for(const [i,p]of all.entries()){const b=await sharp({create:{width:300,height:500,channels:3,background:{r:30+i*30,g:50,b:120}}}).png().toBuffer();bytes.set(url(p),b);await fs.writeFile(root+'/'+p.imagem,b)}
 const title=p=>`<div class="tyJCtd" id="fonte-${p.identityKey}"><p>${p.nome}</p>${p.codigoFornecedor?'<p>Cód: '+p.codigoFornecedor+'</p>':''}<p>(P,M) R$ 100,00</p></div>`
 const photo=p=>`<div class="tyJCtd"><img src="${url(p)}"></div>`
 const page=({independent=null,quarantine=true,missing=false,unbounded=false}={})=>{
  const anchors=all.slice(0,3).map(p=>'<div>'+photo(p)+title(p)+'</div>').join('')
  const ambiguous=quarantine?(unbounded?photo(all[3])+title(all[3])+title(all[4]):'<div class="coluna">'+photo(all[3])+title(all[3])+title(all[4])+'</div>'):all.slice(3,5).map(p=>'<div>'+photo(p)+title(p)+'</div>').join('')
  return '<!doctype html><html><body><section id="secao">'+(independent?'<div>'+photo(independent)+title(independent)+'</div>':'')+anchors+ambiguous+(missing?'':'<div>'+photo(all[5])+title(all[5])+'</div>')+'</section></body></html>'
 }
 const normal=parseCatalogo(page({quarantine:false})),records=all.map((p,i)=>({id:p.identityKey,nome:p.nome,batchIds:[i<3?'atual':'legado'],blackFridayEligible:false,evidence:{codigoFornecedor:p.codigoFornecedor,sourceKeys:[normal.items[i].sourceKey],imageUrls:[],imageSha256:digest(bytes.get(url(p))),sourceImageFingerprints:[{sha256:digest(bytes.get(url(p))),sourceKeys:[normal.items[i].sourceKey]}]}}))
 const history={schemaVersion:1,campaigns:{blackFriday:{active:false}},baseline:{productCount:6,fastDeliveryIds:[],maxObservedImportSize:20},source:{url:SOURCE_URL,validation:{recognizedProducts:6,productsWithoutImages:0,structuralFormat:normal.stats.structuralFormat},frontier:createAnchor(all.slice(0,3).map((p,i)=>({...p,productId:p.identityKey,imageSha256:records[i].evidence.imageSha256,sourceKeys:records[i].evidence.sourceKeys})),{batchId:'atual'})},reconciliation:{automaticArchivingEnabled:true,persistObservations:true},batches:[{id:'legado',legacy:true,productIds:all.slice(3).map(p=>p.identityKey)},{id:'atual',legacy:false,productIds:all.slice(0,3).map(p=>p.identityKey)}],products:records}
 const products=archiveBody?all.filter(p=>p!==all[4]):all
 if(archiveBody)Object.assign(records[4],{archivedAt:'2026-12-01T12:00:00Z',archiveReason:'ausente-na-fonte',status:'archived',snapshot:structuredClone(all[4]),publicSlug:all[4].slug})
 history.sourceIdentities=buildSourceIdentities({products,history,confirmedAt:'2026-12-01T10:00:00Z',runId:'antes'})
 validateProducts(products,history)
 const source='let produtos = '+JSON.stringify(products)+'\nlet produtosArquivados = '+JSON.stringify(archiveBody?[{id:all[4].identityKey,slug:all[4].slug}]:[])+'\n'
 await fs.writeFile(root+'/script.js',source);await fs.writeFile(root+'/data/catalog-history.json',JSON.stringify(history)+'\n')
 const transport=options=>{
  const html=page(options),fetchImpl=async request=>{assert.equal(request,SOURCE_URL);return new Response(html,{headers:{'content-type':'text/html'}})}
  const renderSource=async()=>{
   const parsed=parseCatalogo(html),requests=[...parsed.items.filter(i=>i.imageUrl),...[...new Map(parsed.items.filter(i=>i.imageAssociation).map(i=>[i.imageAssociation.scopeKey,i.imageAssociation])).values()].flatMap(s=>s.imageUrls.map((imageUrl,index)=>({imageUrl,sourceKey:'association:'+s.scopeKey+':'+index})))],imageBytes=new Map()
   const imageFingerprints=requests.map(item=>{const b=bytes.get(item.imageUrl);assert(b);imageBytes.set(item.sourceKey,b);return {imageUrl:item.imageUrl,sourceKeys:[item.sourceKey],status:200,sha256:digest(b),width:300,height:500,format:'png',extension:'png'}})
   return {items:parsed.items,parseErrors:parsed.errors,nodes:parsed.items.map((item,visualOrder)=>({sourceKey:item.sourceKey,visible:true,visualOrder,alternatives:1,imageURLs:item.imageAssociation?.imageUrls||[item.imageUrl]})),metadata:{url:SOURCE_URL},imageFingerprints,imageBytes,fingerprintComplete:true}
  }
  return {fetchImpl,renderSource}
 }
 return {root,all,products,history,source,bytes,url,transport}
}
async function run(f,options={},extra={}){return executeUpdate({root:f.root,...f.transport(options),dryRun:true,now,...extra})}
test('A: ambiguidade real isolável retorna exit 0 sem vincular ou alterar produtos',async()=>{
 const f=await fixture();let output
 const exit=await runCLI({args:['--dry-run'],projectRoot:f.root,env:{},runUpdate:()=>run(f),stdout:value=>output=JSON.parse(value)})
 assert.equal(exit,0);assert.equal(output.status,'ok_with_quarantine');assert.equal(output.criticalAmbiguities,1);assert.equal(output.quarantinedGroups,1);assert.equal(output.changed,false)
 assert.equal(output.destructiveOperationsAllowed,false);assert.deepEqual(output.quarentena.productIds,['id-3','id-4'])
 assert.equal(await fs.readFile(f.root+'/script.js','utf8'),f.source)
})
test('B: produto comprovadamente independente entra no plano sem tocar o grupo',async()=>{
 const f=await fixture(),p={...f.all[5],identityKey:'novo',slug:'novo',nome:'Vestido Celeste Inedito',codigoFornecedor:'9001'}
 f.bytes.set(f.url(p),await sharp({create:{width:300,height:500,channels:3,background:'green'}}).png().toBuffer())
 const result=await run(f,{independent:p});assert.equal(result.novos,1);assert.equal(result.changed,true);assert.equal(result.quarantinedGroups,1);assert.equal(result.arquivados,0)
 assert.equal(await fs.readFile(f.root+'/script.js','utf8'),f.source)
})
test('C: quarentena bloqueia arquivamento inclusive com opção habilitada',async()=>{
 const f=await fixture(),result=await run(f,{missing:true},{automaticArchive:true})
 assert.equal(result.arquivados,0);assert.equal(result.reconciliacao.safety.safeToArchive,false);assert.equal(result.reconciliacao.counts.confirmedAbsent,0)
})
test('D: identidade arquivada relacionada não pode ser restaurada',async()=>{
 const f=await fixture({archiveBody:true}),result=await run(f)
 assert.equal(result.restaurados,0);assert.equal(result.reconciliacao.safety.safeToRestore,false);assert(result.quarentena.productIds.includes('id-4'))
})
test('E: nova foto/código que compartilha candidato fica dentro do bloqueio',async()=>{
 const f=await fixture(),result=await run(f),q=result.quarentena
 assert.throws(()=>assertIndependent(q,{...f.all[3],sourceKey:'outro',imageSha256:digest(f.bytes.get(f.url(f.all[3])))}),/intersecta/)
 assert.equal(result.variantesNovas,0)
})
test('F: fonte sem escopo isolável permanece fatal e exit 1',async()=>{
 const f=await fixture();let output
 const exit=await runCLI({args:['--dry-run'],projectRoot:f.root,env:{},runUpdate:()=>run(f,{unbounded:true}),stdout:value=>output=JSON.parse(value),stderr:()=>{}})
 assert.equal(exit,1);assert.equal(output.changed,false)
})
test('G: fonte normal preserva comportamento anterior sem quarentena',async()=>{
 const f=await fixture(),result=await run(f,{quarantine:false})
 assert.equal(result.status,'ok');assert.equal(result.quarantinedGroups,0);assert.equal(result.changed,false)
})
test('barreira final recusa vínculo, preço, grade, arquivamento ou código alterado no grupo',async()=>{
 const f=await fixture(),result=await run(f)
 for(const field of ['nome','codigoFornecedor','imagem','tamanhos','precoRegular','novidade']){
  const next=structuredClone(f.products);next[3][field]='mudança não autorizada'
  assert.throws(()=>assertQuarantinePreserved({quarantine:result.quarentena,beforeProducts:f.products,afterProducts:next,beforeHistory:f.history,afterHistory:f.history}),/quarentena/)
 }
})
test('fechamento inclui código compartilhado e alias histórico mesmo fora da coluna ambígua',async()=>{
 const f=await fixture();f.all[3].codigoFornecedor='00999';f.history.products[3].evidence.codigoFornecedor='00999'
 f.history.products.push({id:'alias-antigo',consolidatedInto:'id-3',nome:f.all[3].nome,snapshot:{...f.all[3],slug:'alias-antigo'}})
 const other={...f.all[5],identityKey:'outra-ocorrencia',nome:'Vestido Horizonte Inedito',codigoFornecedor:'00999'}
 f.bytes.set(f.url(other),await sharp({create:{width:300,height:500,channels:3,background:'yellow'}}).png().toBuffer())
 const verified=await readVerifiedCatalog({root:f.root,...f.transport({independent:other}),allowPartial:true,fingerprintImages:true})
 const q=buildQuarantine({products:f.products,history:f.history,first:verified.first,second:verified.second})
 assert.equal(q.fatalReasons.length,0);assert(q.productIds.includes('alias-antigo'));assert(q.sourceKeys.includes('fonte-outra-ocorrencia:produto:1'))
 assert.throws(()=>assertIndependent(q,{...other,sourceKey:'outra',imageSha256:digest('imagem independente')}),/intersecta/)
 assert.throws(()=>assertIndependent(q,{nome:'Outro modelo',categoria:'Outros',sourceKey:'outra',slug:'alias-antigo'}),/intersecta/)
})
test('mudança de fotografia candidata entre leituras impede isolar a quarentena',async()=>{
 const f=await fixture(),verified=await readVerifiedCatalog({root:f.root,...f.transport({}),allowPartial:true,fingerprintImages:true})
 const second=structuredClone(verified.second)
 for(const item of second.items)if(item.associationImages)item.associationImages[0].sha256=digest('outra foto')
 const q=buildQuarantine({products:f.products,history:f.history,first:verified.first,second})
 assert.equal(q.status,'blocked');assert(q.fatalReasons.length)
})
test('similaridade nominal sozinha não inclui Emma nem outra grafia próxima na quarentena',async()=>{
 const f=await fixture(),verified=await readVerifiedCatalog({root:f.root,...f.transport({}),allowPartial:true,fingerprintImages:true})
 const emma={...f.all[3],identityKey:'emma-independente',slug:'conjunto-emma',nome:'Conjunto Emma',imagem:'assets/imagens/produtos/emma-distinta.png'}
 const history=structuredClone(f.history)
 history.products.push({id:emma.identityKey,nome:emma.nome,evidence:{imageSha256:digest('fotografia exclusiva da Emma'),sourceKeys:['modulo-exclusivo-emma'],occurrences:[],sourceImageFingerprints:[]}})
 const q=buildQuarantine({products:[...f.products,emma],history,first:verified.first,second:verified.second})
 assert.equal(q.status,'ok_with_quarantine');assert.deepEqual(q.productIds,['id-3','id-4'])
 assert.doesNotThrow(()=>assertIndependent(q,{...emma,sourceKey:'modulo-exclusivo-emma',imageSha256:digest('fotografia exclusiva da Emma')}))
})

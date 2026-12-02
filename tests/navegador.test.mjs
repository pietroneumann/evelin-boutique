import test from 'node:test'
import assert from 'node:assert/strict'
import {orderVisualNodes,renderCatalogo,fingerprintCatalogImages} from '../scripts/catalogo/navegador.mjs'
import {digest} from '../scripts/catalogo/model.mjs'
const node=(sourceKey,columnTop,columnLeft,top,domOrder,visible=true)=>({sourceKey,columnTop,columnLeft,top,domOrder,visible})

test('ordem visual usa a coluna e linha da foto, não o tamanho desigual da legenda',()=>{
    const original=[node('direita',100,500,420,0),node('esquerda',100,20,600,1),node('linha2',800,20,1200,2)]
    const frozen=JSON.stringify(original),result=orderVisualNodes(original)
    assert.deepEqual(result.map(n=>n.sourceKey),['esquerda','direita','linha2'])
    assert.equal(JSON.stringify(original),frozen)
})
test('duas peças da mesma coluna preservam a ordem vertical interna',()=>{
    const result=orderVisualNodes([node('saia',100,20,800,1),node('blusa',100,20,550,0),node('vizinha',100,500,600,2)])
    assert.deepEqual(result.map(n=>n.sourceKey),['blusa','saia','vizinha'])
})
test('itens offscreen continuam visíveis; variantes ocultas não recebem posição visual',()=>{
    const result=orderVisualNodes([node('mobile-oculto',0,0,0,0,false),node('visivel-fora-da-tela',30000,20,30500,1)])
    assert.equal(result[0].sourceKey,'visivel-fora-da-tela');assert.equal(result[0].visualOrder,0)
    assert.equal(result[1].visible,false);assert.equal(result[1].visualOrder,null)
})
test('navegador recusa URL fora da fonte oficial antes de iniciar Chrome',async()=>{
    await assert.rejects(()=>renderCatalogo({root:process.cwd(),url:'https://example.com/'}),/fonte oficial/)
})

const sourceImage=(sourceKey,imageUrl,nome='Conjunto Exemplo')=>({sourceKey,imageUrl,nome})
const imageA='https://sites.google.com/sitesv-images-rt/foto-publica-a=w1280'
const imageB='https://sites.google.com/sitesv-images-rt/foto-publica-b=w1280'
const rawResponse=url=>({url,status:200,body:Buffer.from(url.endsWith('a=w1280')?'bytes-originais-a':'bytes-originais-b').toString('base64')})
const inspectBytes=async bytes=>({sha256:digest(bytes),format:'jpeg',width:600,height:1100,extension:'jpg'})

test('fingerprint mantém duas peças distintas vinculadas à mesma fotografia',async()=>{
    const result=await fingerprintCatalogImages({items:[sourceImage('blusa',imageA,'Blusa Exemplo'),sourceImage('saia',imageA,'Saia Exemplo')],evaluate:async(fn,urls)=>urls.map(rawResponse),inspect:inspectBytes})
    assert.equal(result.complete,true);assert.equal(result.records.length,1)
    assert.deepEqual(result.records[0].sourceKeys,['blusa','saia'])
    assert.equal(result.records[0].sha256,digest(Buffer.from('bytes-originais-a')))
})

test('mesmo nome com imagens distintas recebe fingerprints distintos sem deduplicação por título',async()=>{
    const result=await fingerprintCatalogImages({items:[sourceImage('variante-a',imageA),sourceImage('variante-b',imageB)],evaluate:async(fn,urls)=>urls.map(rawResponse),inspect:inspectBytes})
    assert.equal(result.complete,true);assert.equal(result.records.length,2)
    assert.notEqual(result.records[0].sha256,result.records[1].sha256)
})

test('imagem recusada pela fonte deixa auditoria incompleta e não fabrica hash',async()=>{
    const result=await fingerprintCatalogImages({items:[sourceImage('a',imageA)],evaluate:async()=>[{url:imageA,status:null,error:'HTTP 403'}],inspect:inspectBytes})
    assert.equal(result.complete,false);assert.equal(result.decodedImages,0)
    assert.equal(result.records[0].sha256,undefined);assert.equal(result.records[0].error,'HTTP 403')
})

test('erro de decodificação da imagem é preservado como ausência de fingerprint confiável',async()=>{
    const result=await fingerprintCatalogImages({items:[sourceImage('a',imageA)],evaluate:async(fn,urls)=>urls.map(rawResponse),inspect:async()=>{throw new Error('Imagem corrompida')}})
    assert.equal(result.complete,false);assert.equal(result.records[0].error,'Imagem corrompida')
    assert.equal(result.records[0].sha256,undefined)
})

test('fingerprint recusa origem não autorizada sem iniciar download',async()=>{
    const result=await fingerprintCatalogImages({items:[sourceImage('privada','https://example.com/arquivo.jpg')],evaluate:async()=>{throw new Error('Não deveria executar')}})
    assert.equal(result.complete,false);assert.equal(result.decodedImages,0)
    assert.match(result.records[0].error,/não autorizada/u)
})

test('coleta de fingerprint limita cada lote a três requisições e mantém progresso',async()=>{
    const batches=[],progress=[]
    const items=Array.from({length:8},(_,index)=>sourceImage('item-'+index,'https://sites.google.com/sitesv-images-rt/foto-'+index+'=w1280'))
    const result=await fingerprintCatalogImages({items,evaluate:async(fn,urls)=>{batches.push(urls.length);return urls.map(rawResponse)},inspect:inspectBytes,onProgress:state=>progress.push(state.processed)})
    assert.deepEqual(batches,[3,3,2]);assert.deepEqual(progress,[3,6,8]);assert.equal(result.complete,true)
    await assert.rejects(()=>fingerprintCatalogImages({items,evaluate:async()=>[],concurrency:4}),/Concorrência/u)
})

test('Chrome interrompido marca todas as imagens afetadas como não verificadas',async()=>{
    const result=await fingerprintCatalogImages({items:[sourceImage('a',imageA),sourceImage('b',imageB)],evaluate:async()=>{throw new Error('Conexão encerrada')},inspect:inspectBytes})
    assert.equal(result.complete,false);assert.equal(result.records.length,2)
    assert.ok(result.records.every(record=>record.error.includes('Conexão encerrada')&&!record.sha256))
})

test('bytes nativos da imagem exibida têm prioridade e ficam somente no Map em memória',async()=>{
    const bytes=Buffer.from('imagem nativa sem recompressão')
    const result=await fingerprintCatalogImages({items:[sourceImage('a',imageA)],evaluate:async()=>{throw new Error('Não deve refazer GET')},readResource:async url=>({url,status:200,bytes,method:'Page.getResourceContent'}),inspect:inspectBytes})
    assert.equal(result.complete,true)
    assert.equal(result.records[0].method,'Page.getResourceContent')
    assert.equal(result.records[0].sha256,digest(bytes))
    assert.equal(result.imageBytes.get('a'),bytes)
    assert.equal(JSON.stringify(result).includes('imagem nativa'),false)
})

test('reaproveita imagem nativa concluída durante uma tentativa auxiliar recusada',async()=>{
    let reads=0
    const bytes=Buffer.from('bytes nativos carregados posteriormente')
    const result=await fingerprintCatalogImages({items:[sourceImage('a',imageA)],evaluate:async()=>[{url:imageA,status:null,error:'HTTP 403'}],readResource:async url=>++reads===1?null:{url,status:200,bytes,method:'Page.getResourceContent'},inspect:inspectBytes})
    assert.equal(reads,2);assert.equal(result.complete,true)
    assert.equal(result.records[0].sha256,digest(bytes));assert.equal(result.imageBytes.get('a'),bytes)
})

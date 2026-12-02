import test from 'node:test'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import {fingerprintVisual,compareVisual,validateVisualFingerprint,sameDecodedImage} from '../scripts/catalogo/impressao-visual.mjs'

async function fixture(){
    const width=120,height=200,pixels=Buffer.alloc(width*height*3)
    for(let y=0;y<height;y++)for(let x=0;x<width;x++){
        const i=(y*width+x)*3
        pixels[i]=Math.round(x*200/width)
        pixels[i+1]=Math.round(y*180/height)
        pixels[i+2]=x<width/2?40:210
    }
    return sharp(pixels,{raw:{width,height,channels:3}}).png().toBuffer()
}

test('impressão visual é determinística e explicável sem conter os bytes originais',async()=>{
    const bytes=await fixture(),a=await fingerprintVisual(bytes),b=await fingerprintVisual(bytes)
    assert.deepEqual(a,b)
    assert.equal(a.version,1);assert.equal(a.width,120);assert.equal(a.height,200);assert.equal(a.aspect,0.6)
    assert.equal(Buffer.from(a.gridRGBbase64,'base64').length,24*40*3)
    assert.match(a.edgeHash,/^[a-f0-9]{64}$/u)
    assert.match(a.decodedPixelSha256,/^[a-f0-9]{64}$/u)
    assert.equal(sameDecodedImage(a,b),true)
    assert.equal(validateVisualFingerprint(a),true)
    assert.deepEqual(compareVisual(a,b),{mae:0,max:0,maxPixelEuclidean:0,differentPixels:0,edgeDistance:0,aspectDelta:0,aspectRelativeDelta:0,equal:true})
    assert.equal(JSON.stringify(a).includes(bytes.toString('base64')),false)
})

test('reempacotamento PNG sem alterar pixels mantém impressão igual mesmo com bytes diferentes',async()=>{
    const bytes=await fixture(),repacked=await sharp(bytes).png({compressionLevel:0}).toBuffer()
    assert.notDeepEqual(bytes,repacked)
    assert.equal(compareVisual(await fingerprintVisual(bytes),await fingerprintVisual(repacked)).equal,true)
    assert.equal(sameDecodedImage(await fingerprintVisual(bytes),await fingerprintVisual(repacked)),true)
})

test('JPEG e redimensionamento são relatados por métricas, sem decidir identidade',async()=>{
    const bytes=await fixture(),encoded=await sharp(bytes).resize(60).jpeg({quality:90}).toBuffer()
    const result=compareVisual(await fingerprintVisual(bytes),await fingerprintVisual(encoded))
    assert.ok(Number.isFinite(result.mae)&&result.mae>=0)
    assert.ok(Number.isSafeInteger(result.max)&&result.max>=0)
    assert.ok(result.edgeDistance>=0&&result.edgeDistance<=256)
    assert.equal(result.aspectRelativeDelta,0)
    assert.equal(Object.hasOwn(result,'identityConfirmed'),false)
    assert.equal(Object.hasOwn(result,'sameProduct'),false)
})

test('alteração localizada de acabamento aparece nas diferenças e nunca recebe equivalência exata',async()=>{
    const bytes=await fixture(),stripe=await sharp({create:{width:120,height:8,channels:3,background:'white'}}).png().toBuffer()
    const changed=await sharp(bytes).composite([{input:stripe,left:0,top:145}]).png().toBuffer()
    const result=compareVisual(await fingerprintVisual(bytes),await fingerprintVisual(changed))
    assert.equal(result.equal,false);assert.ok(result.mae>0);assert.ok(result.max>0);assert.ok(result.differentPixels>0)
})

test('mudança de cor preservando contorno não é equivalência exata',async()=>{
    const bytes=await fixture(),changed=await sharp(bytes).modulate({hue:100}).png().toBuffer()
    const result=compareVisual(await fingerprintVisual(bytes),await fingerprintVisual(changed))
    assert.equal(result.equal,false);assert.ok(result.max>0)
})

test('orientação EXIF é aplicada antes de medir proporção e grade',async()=>{
    const bytes=await sharp(await fixture()).jpeg().withMetadata({orientation:6}).toBuffer()
    const result=await fingerprintVisual(bytes)
    assert.equal(result.width,200);assert.equal(result.height,120)
    assert.equal(validateVisualFingerprint(result),true)
})

test('fingerprints malformados e imagens inválidas são rejeitados',async()=>{
    await assert.rejects(()=>fingerprintVisual(Buffer.from('não é imagem')))
    await assert.rejects(()=>fingerprintVisual(Buffer.alloc(0)))
    const good=await fingerprintVisual(await fixture())
    assert.throws(()=>compareVisual({...good,edgeHash:'f'},good),/Hash de bordas/u)
    assert.throws(()=>validateVisualFingerprint({...good,aspect:2}),/Proporção/u)
    assert.throws(()=>validateVisualFingerprint({...good,gridRGBbase64:'AAAA'}),/Grade RGB/u)
    assert.throws(()=>validateVisualFingerprint({...good,width:100000,height:100000}),/Dimensões/u)
    assert.throws(()=>validateVisualFingerprint({...good,decodedPixelSha256:'incompleto'}),/pixels decodificados/u)
})

test('um detalhe fino perdido pela grade não pode produzir igualdade integral de imagem',async()=>{
    const width=120,height=200,base=Buffer.alloc(width*height*3,100),modified=Buffer.from(base)
    modified[(100*width+60)*3]=101
    const before=await sharp(base,{raw:{width,height,channels:3}}).png().toBuffer()
    const after=await sharp(modified,{raw:{width,height,channels:3}}).png().toBuffer()
    const a=await fingerprintVisual(before),b=await fingerprintVisual(after)
    assert.equal(compareVisual(a,b).equal,true,'Este detalhe não é capturado pela grade de diagnóstico.')
    assert.equal(sameDecodedImage(a,b),false)
})

test('impressões antigas sem hash integral nunca são presumidas iguais por pixels',async()=>{
    const known=await fingerprintVisual(await fixture()),old={...known}
    delete old.decodedPixelSha256
    assert.equal(validateVisualFingerprint(old),true)
    assert.equal(sameDecodedImage(old,known),false)
    assert.equal(sameDecodedImage(old,old),false)
})

test('metadados EXIF adicionais não alteram o hash integral dos pixels JPEG',async()=>{
    const jpeg=await sharp(await fixture()).jpeg({quality:95}).toBuffer()
    const tiff=Buffer.alloc(34)
    tiff.write('II',0);tiff.writeUInt16LE(42,2);tiff.writeUInt32LE(8,4)
    tiff.writeUInt16LE(1,8);tiff.writeUInt16LE(0x010e,10);tiff.writeUInt16LE(2,12)
    tiff.writeUInt32LE(8,14);tiff.writeUInt32LE(26,18);tiff.writeUInt32LE(0,22)
    tiff.write('fixture\0',26)
    const payload=Buffer.concat([Buffer.from('Exif\0\0'),tiff]),segment=Buffer.alloc(4)
    segment[0]=0xff;segment[1]=0xe1;segment.writeUInt16BE(payload.length+2,2)
    const metadataOnly=Buffer.concat([jpeg.subarray(0,2),segment,payload,jpeg.subarray(2)])
    assert.ok((await sharp(metadataOnly).metadata()).exif)
    assert.notDeepEqual(jpeg,metadataOnly)
    assert.equal(sameDecodedImage(await fingerprintVisual(jpeg),await fingerprintVisual(metadataOnly)),true)
})

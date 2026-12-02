import assert from 'node:assert/strict'
import sharp from 'sharp'
import {createHash} from 'node:crypto'

const columns=24,rows=40,channels=3,gridBytes=columns*rows*channels
const round=value=>Math.round(value*1000000)/1000000

/** Representação diagnóstica de uma fotografia, sem salvar ou modificar o arquivo original. */
export async function fingerprintVisual(bytes){
    assert.ok(Buffer.isBuffer(bytes)&&bytes.length>0&&bytes.length<=20*1024*1024,'Bytes de imagem inválidos.')
    const image=sharp(bytes,{failOn:'warning',limitInputPixels:40000000})
    const metadata=await image.metadata()
    assert.ok(['jpeg','png','webp'].includes(metadata.format),'Formato visual não suportado.')
    assert.equal(metadata.pages||1,1,'Animação não é fotografia estática.')
    const rotated=[5,6,7,8].includes(metadata.orientation)
    const width=rotated?metadata.height:metadata.width,height=rotated?metadata.width:metadata.height
    assert.ok(Number.isSafeInteger(width)&&width>0&&Number.isSafeInteger(height)&&height>0)
    const [rgb,grey,decoded]=await Promise.all([
        image.clone().rotate().resize(columns,rows,{fit:'fill',kernel:'lanczos3'}).removeAlpha().toColourspace('srgb').raw().toBuffer(),
        image.clone().rotate().resize(17,16,{fit:'fill',kernel:'lanczos3'}).removeAlpha().greyscale().raw().toBuffer(),
        image.clone().rotate().removeAlpha().toColourspace('srgb').raw().toBuffer(),
    ])
    assert.equal(rgb.length,gridBytes)
    assert.equal(grey.length,17*16)
    assert.equal(decoded.length,width*height*channels,'Pixels decodificados não correspondem às dimensões.')
    const bits=[]
    for(let y=0;y<16;y++)for(let x=0;x<16;x++)bits.push(grey[y*17+x]>grey[y*17+x+1]?1:0)
    const hash=Buffer.alloc(32)
    bits.forEach((bit,index)=>{if(bit)hash[Math.floor(index/8)]|=1<<(7-index%8)})
    const decodedPixelSha256=createHash('sha256').update(JSON.stringify([width,height,channels])+':').update(decoded).digest('hex')
    return {version:1,width,height,aspect:round(width/height),gridRGBbase64:rgb.toString('base64'),edgeHash:hash.toString('hex'),decodedPixelSha256}
}

export function validateVisualFingerprint(value){
    assert.ok(value&&value.version===1,'Versão de impressão visual inválida.')
    assert.ok(Number.isSafeInteger(value.width)&&value.width>0&&Number.isSafeInteger(value.height)&&value.height>0&&value.width*value.height<=40000000,'Dimensões visuais inválidas.')
    assert.ok(Number.isFinite(value.aspect)&&Math.abs(value.aspect-value.width/value.height)<0.00001,'Proporção visual inconsistente.')
    assert.ok(typeof value.gridRGBbase64==='string'&&value.gridRGBbase64.length===gridBytes*4/3,'Grade RGB visual inválida.')
    const bytes=Buffer.from(value.gridRGBbase64,'base64')
    assert.ok(bytes.length===gridBytes&&bytes.toString('base64')===value.gridRGBbase64,'Grade RGB não é base64 canônico.')
    assert.ok(typeof value.edgeHash==='string'&&/^[a-f0-9]{64}$/u.test(value.edgeHash),'Hash de bordas inválido.')
    if(value.decodedPixelSha256!==undefined)assert.ok(typeof value.decodedPixelSha256==='string'&&/^[a-f0-9]{64}$/u.test(value.decodedPixelSha256),'Hash dos pixels decodificados inválido.')
    return true
}

/** Igualdade integral de pixels; impressões antigas ou apenas semelhantes não bastam. */
export function sameDecodedImage(first,second){
    validateVisualFingerprint(first);validateVisualFingerprint(second)
    return Boolean(first.decodedPixelSha256&&second.decodedPixelSha256&&first.width===second.width&&first.height===second.height&&first.decodedPixelSha256===second.decodedPixelSha256)
}

/** Métricas explicáveis, sem decisão de identidade ou promoção automática de correspondência. */
export function compareVisual(first,second){
    validateVisualFingerprint(first);validateVisualFingerprint(second)
    const a=Buffer.from(first.gridRGBbase64,'base64'),b=Buffer.from(second.gridRGBbase64,'base64')
    let absolute=0,max=0,maxPixelEuclidean=0,differentPixels=0
    for(let pixel=0;pixel<columns*rows;pixel++){
        let square=0,changed=false
        for(let channel=0;channel<channels;channel++){
            const delta=Math.abs(a[pixel*channels+channel]-b[pixel*channels+channel])
            absolute+=delta;max=Math.max(max,delta);square+=delta*delta;changed||=delta>0
        }
        maxPixelEuclidean=Math.max(maxPixelEuclidean,Math.sqrt(square))
        differentPixels+=Number(changed)
    }
    const edgeA=Buffer.from(first.edgeHash,'hex'),edgeB=Buffer.from(second.edgeHash,'hex')
    let edgeDistance=0
    for(let index=0;index<edgeA.length;index++){
        let value=edgeA[index]^edgeB[index]
        while(value){edgeDistance+=value&1;value>>=1}
    }
    const aspectDelta=Math.abs(first.aspect-second.aspect)
    return {mae:round(absolute/gridBytes),max,maxPixelEuclidean:round(maxPixelEuclidean),differentPixels,edgeDistance,
        aspectDelta:round(aspectDelta),aspectRelativeDelta:round(aspectDelta/Math.max(first.aspect,second.aspect)),
        equal:max===0&&edgeDistance===0&&aspectDelta<0.000001}
}

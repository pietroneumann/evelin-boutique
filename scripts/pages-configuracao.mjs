import assert from 'node:assert/strict'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
export const REPOSITORY='pietroneumann/evelin-boutique'
export const DOMAIN='evelinboutiquedelivery.com.br'
export function assertArtifactPages(pages,repo){
 assert.equal(repo.default_branch,'main','Branch padrão inesperada.')
 assert.equal(pages.build_type,'workflow','Pages ainda usa publicação por branch. Antes de publicar, selecionar GitHub Actions em Settings > Pages > Source; nenhuma configuração remota foi alterada pelo teste.')
 assert.equal(pages.cname,DOMAIN,'Domínio do Pages inesperado.')
 assert.equal(pages.https_enforced,true,'HTTPS deve permanecer ativo.')
}
export async function checkArtifactPages({sha,fetchImpl=fetch,token=process.env.GITHUB_TOKEN}={}){
 assert(/^[a-f0-9]{40}$/u.test(sha||''),'Commit de publicação inválido.')
 assert.equal(process.env.GITHUB_REPOSITORY,REPOSITORY,'Repositório não autorizado.')
 assert.equal(process.env.GITHUB_REF,'refs/heads/main','Publicação fora de main.')
 const get=async suffix=>{const response=await fetchImpl('https://api.github.com/repos/'+REPOSITORY+suffix,{headers:{Accept:'application/vnd.github+json','User-Agent':'Evelin-Pages-preflight',...(token?{Authorization:'Bearer '+token}:{})},redirect:'error',signal:AbortSignal.timeout(30000)});assert.equal(response.status,200,'Falha ao conferir a configuração do Pages.');return response.json()}
 const [pages,repo,main]=await Promise.all(['/pages','','/commits/main'].map(get))
 assertArtifactPages(pages,repo)
 assert.equal(main.sha,sha,'main mudou; artefato antigo não será publicado.')
 assert.equal(execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),sha,'Checkout difere do commit autorizado.')
 return {sha,buildType:pages.build_type,domain:pages.cname,https:true}
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{console.log(JSON.stringify(await checkArtifactPages({sha:process.argv[2]})))}catch(error){console.error(error.message);process.exitCode=1}
}

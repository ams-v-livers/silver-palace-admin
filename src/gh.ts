import type {Catalog,Entry} from '../lib/types';
export const OWNER='ams-v-livers', REPO='silver-palace-guide', GUIDE='https://'+OWNER+'.github.io/'+REPO+'/';
const API='https://api.github.com/repos/'+OWNER+'/'+REPO;
export async function api(token:string,path:string,method='GET',body?:unknown){
 if(!token)throw Error('GitHubトークンで接続してください。');
 const res=await fetch(API+path,{method,headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined,cache:'no-store'});
 const j=await res.json().catch(()=>({}));
 if(!res.ok)throw Error(res.status===401?'トークンが無効または期限切れです。':res.status===403?'権限が不足しています。対象リポジトリのContentsをRead and writeに設定してください。':res.status===404?'リポジトリまたはファイルが見つかりません。アクセス権もご確認ください。':res.status===409||res.status===422?'公開データが更新されています。再読込して差分を確認してください。':('GitHub API: '+res.status+' '+(j.message||'')));
 return j;
}
export function b64(bytes:Uint8Array){let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s)}
export function dec(s:string){return new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)))}
export async function getCatalog(token:string){const j=await api(token,'/contents/data/catalog.json?ref=main');return {data:JSON.parse(dec(j.content)) as Catalog,sha:j.sha as string};}
export async function saveCatalog(token:string,sha:string,data:Catalog,items:Entry[]){const current=await getCatalog(token);if(current.sha!==sha)throw Error('公開データが別の端末などで変更されています。バックアップを保存し、再読込して差分を確認してください。');const published=items.filter(x=>x.published);const next={revision:data.revision+1,updated:new Date().toISOString(),items:published};const result=await api(token,'/contents/data/catalog.json','PUT',{message:'Update guide catalog',content:b64(new TextEncoder().encode(JSON.stringify(next,null,2))),sha,branch:'main'});return {data:next,sha:result.content.sha};}
export async function uploadImage(token:string,f:File){const exts:Record<string,string>={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'};if(!exts[f.type]||f.size>5*1024*1024)throw Error('PNG / JPEG / WEBPで5MB以下の画像にしてください。');const path='assets/images/'+crypto.randomUUID()+'.'+exts[f.type];await api(token,'/contents/'+path,'PUT',{message:'Add guide image',content:b64(new Uint8Array(await f.arrayBuffer())),branch:'main'});return GUIDE+path;}

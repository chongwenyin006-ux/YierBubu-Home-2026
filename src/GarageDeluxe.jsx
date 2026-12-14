import React,{useEffect,useState} from 'react';
import VehicleImage from './VehicleImage.jsx';
const ids=['lexus-is','lexus-lc','myvi'];
const titles={'lexus-is':'Lexus IS 300/500','lexus-lc':'Lexus LC 500',myvi:'Myvi · W8331M'};
const publicURL=(name)=>import.meta.env.BASE_URL+'vehicles/'+name;
const dbOpen=()=>new Promise((resolve,reject)=>{const q=indexedDB.open('yb-garage-deluxe',1);q.onupgradeneeded=()=>q.result.createObjectStore('packs');q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error)});
async function getPack(){const db=await dbOpen();return new Promise((resolve,reject)=>{const tx=db.transaction('packs','readonly'),q=tx.objectStore('packs').get('v1');q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);tx.oncomplete=()=>db.close()})}
async function putPack(pack){const db=await dbOpen();return new Promise((resolve,reject)=>{const tx=db.transaction('packs','readwrite');tx.objectStore('packs').put(pack,'v1');tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>{db.close();reject(tx.error)};tx.onabort=()=>{db.close();reject(tx.error)}})}
function check(pack){if(pack?.version!==1||!pack.background?.startsWith('data:image/webp;base64,')||!ids.every(id=>pack.originals?.[id]?.startsWith('data:image/gif;base64,')&&pack.parked?.[id]?.startsWith('data:image/webp;base64,')))throw Error('请选择完整车库素材包');return pack}
async function fetchBundledPack(){
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),15000);
 try{
  const get=async name=>{const r=await fetch(publicURL(name),{cache:'no-cache',signal:controller.signal});if(!r.ok)throw Error('素材 HTTP '+r.status);return r.json()};
  const [bg,...cars]=await Promise.all([get('garage-background.json'),...ids.map(id=>get(id+'-assets.json'))]);
  return check({version:1,background:bg.background,originals:Object.fromEntries(ids.map((id,i)=>[id,cars[i].original])),parked:Object.fromEntries(ids.map((id,i)=>[id,cars[i].parked]))});
 }finally{clearTimeout(timer)}
}
export function useGaragePack(){
 const [pack,setPack]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState(''),[attempt,setAttempt]=useState(0);
 useEffect(()=>{let alive=true;setLoading(true);setError('');
  (async()=>{try{
   let p;try{p=await fetchBundledPack()}catch(networkError){try{p=check(await getPack())}catch{throw networkError}}
   if(alive)setPack(p);
  }catch(e){if(alive)setError('原始素材载入失败，请重新载入。');console.warn('Garage assets unavailable',e)}
  finally{if(alive)setLoading(false)}})();
  return()=>{alive=false};
 },[attempt]);
 return {pack,loading,error,retry:()=>setAttempt(v=>v+1),async load(file){if(file.size>16*1024*1024)throw Error('素材包过大');const p=check(JSON.parse(await file.text()));setPack(p);setError('');try{await putPack(p)}catch(e){console.warn('Garage cache unavailable',e)}}}
}
export function GarageBackdrop({pack,night,children}){const [error,setError]=useState('');const src=pack?.background||publicURL('garage.webp');return <>{error===src?children:<img className={'garage-deluxe-bg '+(night?'garage-night':'')} src={src} alt="" onError={()=>setError(src)}/>}</>}
export function ParkedCar({pack,kind,fallback,playing=false}){const [error,setError]=useState('');const src=pack?.parked?.[kind]||publicURL(kind+'-parked.webp');return error===src?fallback:<VehicleImage className="parked-original" src={src} alt={titles[kind]} fallback={fallback} playing={playing}/>}
export function GaragePackPanel({pack,load,vehicle,playing=false,loading=false,error='',retry}){const [msg,setMsg]=useState(''),[preview,setPreview]=useState(false),[busy,setBusy]=useState(false);return <section className="garage-pack-panel"><div><b>樱花车库 · 原始动图素材</b><small>{pack?'已载入完整素材包 · 保留原始 GIF':'自动载入 GitHub 内置原始素材'}</small></div><button type="button" disabled={loading||busy} onClick={retry}>{loading?'正在载入…':'重新载入原始素材'}</button>{error&&<small role="alert">{error}</small>}<label className="garage-pack-upload">{busy?'正在导入…':'导入完整车库素材'}<input disabled={busy} type="file" accept=".json,application/json" onChange={async e=>{const f=e.target.files?.[0];if(!f)return;setBusy(true);try{await load(f);setMsg('导入成功，刷新也会保留。')}catch(err){setMsg('导入失败：'+err.message)}finally{setBusy(false);e.target.value=''}}}/></label><button disabled={!ids.includes(vehicle)} onClick={()=>setPreview(true)}>查看原始 GIF</button><span role="status">{msg}</span>{preview&&ids.includes(vehicle)&&<div className="overlay" onClick={()=>setPreview(false)}><section className="map garage-original-modal" onClick={e=>e.stopPropagation()}><div className="map-head"><h2>{titles[vehicle]}</h2><button onClick={()=>setPreview(false)}>关闭 ×</button></div><VehicleImage src={(playing?pack?.originals?.[vehicle]:pack?.parked?.[vehicle])||publicURL(vehicle+(playing?'.gif':'-parked.webp'))} alt={titles[vehicle]+' 原始动图'} playing={playing} fallback={<p>原始动图尚未载入，请先导入素材包</p>}/><small>原始 GIF · 启动车辆后播放</small></section></div>}</section>}
export function OriginalTravel({pack,kind,fallback,playing=false}){const [error,setError]=useState('');const src=pack?.originals?.[kind]||publicURL(kind+'.gif');return error===src?fallback:<div className="gif-car gif-travel"><VehicleImage src={src} alt={titles[kind]+' 原始动图'} fallback={fallback} playing={playing}/></div>}

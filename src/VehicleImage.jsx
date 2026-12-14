import React,{useEffect,useState} from 'react';
// Freeze the first frame without changing the original file. Cache only static PNGs.
const frames=new Map();
function firstFrame(src){
 if(frames.has(src))return frames.get(src);
 const task=new Promise((resolve,reject)=>{
  const img=new Image();
  img.onload=()=>{try{const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const ctx=c.getContext('2d');ctx.drawImage(img,0,0);resolve(c.toDataURL('image/png'))}catch(e){reject(e)}};
  img.onerror=()=>reject(new Error('vehicle asset unavailable'));img.src=src;
 });
 frames.set(src,task);task.catch(()=>frames.delete(src));return task;
}
export default function VehicleImage({src,playing=false,alt='',className='',fallback=null}){
 const [still,setStill]=useState(null),[error,setError]=useState('');
 useEffect(()=>{if(!src)return;let alive=true;firstFrame(src).then(url=>{if(alive)setStill({src,url})},()=>{if(alive)setError(src)});return()=>{alive=false}},[src]);
 if(!src||error===src)return fallback;
 if(playing)return <img key={src+'-on'} className={className} src={src} alt={alt} onError={()=>setError(src)}/>;
 if(still?.src!==src)return <span className="car-loading" aria-label={alt+' 静止画面载入中'}/>;
 return <img key={src+'-off'} className={className} src={still.url} alt={alt}/>;
}

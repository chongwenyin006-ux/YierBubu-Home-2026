import React,{useEffect,useState} from 'react';
import stickers from './stickers.js';
export function useLivingArt(){const [art,setArt]=useState(null),[state,setState]=useState('loading'),[attempt,setAttempt]=useState(0);useEffect(()=>{let live=true;setState('loading');fetch(import.meta.env.BASE_URL+'living/room-assets.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(p=>{if(p.version!==1||!['sofa','table','tv','cabinet','lamp','curtains','plant','rug','flowers'].every(k=>p.assets?.[k]?.src?.startsWith('data:image/webp;base64,')))throw Error('Invalid art');if(live){setArt(p.assets);setState('ready')}}).catch(()=>{if(live)setState('error')});return()=>{live=false}},[attempt]);return {art,state,retry:()=>setAttempt(a=>a+1)}}
export const livingLayout=[['sofa',32,66,44,32,29,75],['tv',83,47,24,24,43,75],['table',58,83,25,21,54,88],['plant',7,66,13,35,14,84]];
export default function VillaLiving({night=false,tv=false,weather='clear',active='',art=null,lightsOn=true,curtainsOpen=true}) {
 const colors=night?['#747887','#b4a5a4','#c6aa94']:['#e9dfd0','#f8f1e6','#d4b28f'];
 return <svg className="deluxe-art villa-living-art" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
 <defs>
 <linearGradient id="vl-wall" x2="0" y2="1"><stop stopColor={colors[1]}/><stop offset="1" stopColor={colors[0]}/></linearGradient>
 <linearGradient id="vl-floor" x2=".3" y2="1"><stop stopColor="#ac896d"/><stop offset=".45" stopColor="#d7b38e"/><stop offset="1" stopColor="#f0d6b9"/></linearGradient>
 <linearGradient id="vl-wood" x2=".25" y2="1"><stop stopColor="#d6b18a"/><stop offset=".5" stopColor="#a97e58"/><stop offset="1" stopColor="#76543b"/></linearGradient>
 <linearGradient id="vl-fabric" x2="0" y2="1"><stop stopColor="#fff6eb"/><stop offset=".52" stopColor="#e9d6c3"/><stop offset="1" stopColor="#b7a08c"/></linearGradient>
 <linearGradient id="vl-pink" x2=".15" y2="1"><stop stopColor="#f4d1cb"/><stop offset=".55" stopColor="#dba7a4"/><stop offset="1" stopColor="#b47c7d"/></linearGradient>
 <linearGradient id="vl-glass" x2=".2" y2="1"><stop stopColor={night?'#39455f':'#a7c5d4'}/><stop offset=".7" stopColor={night?'#687089':'#e9e5d1'}/><stop offset="1" stopColor="#a6baa3"/></linearGradient>
 <linearGradient id="vl-curtain"><stop stopColor="#bc9d90"/><stop offset=".25" stopColor="#f5e4d7"/><stop offset=".5" stopColor="#c9b0a4"/><stop offset=".78" stopColor="#f5e4d7"/><stop offset="1" stopColor="#c5a89c"/></linearGradient>
 <linearGradient id="vl-tv" x2="1" y2="1"><stop stopColor="#3d4248"/><stop offset=".5" stopColor="#17191d"/><stop offset="1" stopColor="#313236"/></linearGradient>
 <radialGradient id="vl-halo"><stop stopColor="#fff1bd" stopOpacity=".8"/><stop offset="1" stopColor="#ffedb8" stopOpacity="0"/></radialGradient>
 <radialGradient id="vl-leaf"><stop stopColor="#a0bb82"/><stop offset="1" stopColor="#426b48"/></radialGradient>
 <filter id="vl-shadow" x="-30%" y="-40%" width="160%" height="190%"><feDropShadow dx="2" dy="10" stdDeviation="9" floodColor="#5c4533" floodOpacity=".30"/></filter>
 <filter id="vl-blur"><feGaussianBlur stdDeviation="9"/></filter>
 <pattern id="vl-grain" width="40" height="27" patternUnits="userSpaceOnUse"><path d="M0 7Q18 4 40 7M0 20Q20 16 40 20" fill="none" stroke="#79563b" strokeOpacity=".10" strokeWidth=".7"/></pattern>
 <pattern id="vl-weave" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0h6M0 0v6" stroke="#8f7969" strokeWidth=".5" opacity=".14"/></pattern>
 <clipPath id="vl-window"><rect x="352" y="104" width="560" height="313" rx="3"/></clipPath>
 </defs>
 <rect width="1280" height="720" fill="url(#vl-wall)"/>
 <path d="M0 0H1280L1160 72H130Z" fill="#f4ede0"/><path d="M0 0L130 72V446L0 510Z" fill="#cdb7a5"/><path d="M1280 0L1160 72V446L1280 510Z" fill="#bfa995"/>
 <path d="M130 72H1160V446H130Z" fill="url(#vl-wall)"/>
 <path d="M0 510L130 446H1160L1280 510V720H0Z" fill="url(#vl-floor)"/>
 <path d="M0 510L130 446H1160L1280 510" fill="none" stroke="#a88a72" strokeWidth="8"/>
 {Array.from({length:20},(_,i)=><path key={i} d={'M'+(130+i*54)+' 450L'+(-580+i*128)+' 720'} stroke="#927153" opacity=".30" strokeWidth="1.3"/>)}
 {[476,510,555,613,680].map(y=><path key={y} d={'M0 '+y+'H1280'} stroke="#927153" opacity=".27"/>)}
 <path d="M0 510L130 446H1160L1280 510V720H0Z" fill="url(#vl-grain)"/>
 <path d="M130 73H1160" stroke="#fff4d3" strokeWidth="5"/><path d="M100 54H1190L1250 15H32Z" fill="#e5d8c7" stroke="#d1c0ac" strokeWidth="2"/>
 {[190,385,640,895,1090].map(x=><g key={x}><ellipse cx={x} cy="42" rx="13" ry="4" fill="#fff6ce"/><ellipse cx={x} cy="76" rx="80" ry="49" fill="url(#vl-halo)" opacity={lightsOn?(night?.9:.38):0}/></g>)}
 <rect x="339" y="91" width="587" height="339" rx="4" fill="#9d8978" filter="url(#vl-shadow)"/><rect x="348" y="100" width="568" height="321" fill="#f0e6d9"/>
 <g clipPath="url(#vl-window)"><rect x="352" y="104" width="560" height="313" fill="url(#vl-glass)"/>
 <circle cx="830" cy="156" r="32" fill={night?'#f1e4ca':'#fff5d2'} opacity=".9"/>
 <path d="M352 297Q485 216 604 285T912 255V418H352Z" fill={night?'#5b7367':'#9ab49b'}/><path d="M352 334Q490 267 632 330T912 290V418H352Z" fill={night?'#4e665d':'#7c9e78'}/>
 {[382,450,510,786,860,900].map((x,i)=><g key={x}><path d={'M'+x+' 395v-93l-15 -30m15 42 19-38'} stroke="#6b5948" strokeWidth="5"/>{Array.from({length:13},(_,j)=><ellipse key={j} cx={x+Math.sin(j*2.4)*31} cy={284+(j*17)%61} rx={16+j%4*3} ry={11+j%3*4} fill={['#cfa3a7','#e8bcc0','#f5d4ce','#a8be98'][j%4]} opacity=".92"/>)}</g>)}
 <path d="M352 376H912M352 400H912" stroke="#e6e1d4" strokeWidth="7"/>{Array.from({length:16},(_,i)=><path key={i} d={'M'+(361+i*36)+' 376v45'} stroke="#e0d8cd" strokeWidth="4"/>)}
 {weather==='rain'&&Array.from({length:35},(_,i)=><path className="window-rain" key={i} d={'M'+(355+i*47%557)+' '+(105+i*61%310)+'l-10 25'} stroke="#eaf3f4" strokeWidth="2" style={{animationDelay:-i*.12+'s'}}/>)}
 {weather==='snow'&&Array.from({length:30},(_,i)=><circle className="window-snow" key={i} cx={355+i*59%557} cy={105+i*43%310} r={2+i%3} fill="#fff" style={{animationDelay:-i*.2+'s'}}/>)}
 <path d="M360 106h90L360 272Z M726 106h40L590 416h-37Z" fill="#fff" opacity=".12"/>
 </g><path d="M535 100V422M726 100V422M348 262H916" stroke="#e8dfd3" strokeWidth="7"/><path d="M540 100V422M731 100V422" stroke="#9d8e7f" strokeWidth="1.6"/>
{art?<g className="real-living-layers" pointerEvents="none">
 <defs><clipPath id="vl-curtain-left"><rect x="290" y="80" width="132" height="370"/></clipPath><clipPath id="vl-curtain-right"><rect x="833" y="80" width="137" height="370"/></clipPath><clipPath id="vl-tv-screen"><rect x="944" y="272" width="227" height="126" rx="3"/></clipPath></defs>
 <g data-furniture="curtains">{curtainsOpen?<><image href={art.curtains.src} x="295" y="83" width="673" height="365" preserveAspectRatio="none" clipPath="url(#vl-curtain-left)"/><image href={art.curtains.src} x="295" y="83" width="673" height="365" preserveAspectRatio="none" clipPath="url(#vl-curtain-right)"/></>:<image href={art.curtains.src} x="295" y="83" width="673" height="365" preserveAspectRatio="none"/>}</g>
 <g data-furniture="rug"><image href={art.rug.src} x="100" y="477" width="1040" height="233" preserveAspectRatio="none"/></g>
 <g data-furniture="cabinet"><image href={art.cabinet.src} x="906" y="407" width="310" height="101" preserveAspectRatio="none" style={{filter:lightsOn?'none':'brightness(.72)'}}/></g>
 <g data-furniture="tv"><image href={art.tv.src} x="930" y="260" width="255" height="150" preserveAspectRatio="none"/>{tv&&<g clipPath="url(#vl-tv-screen)"><rect x="940" y="268" width="239" height="134" fill="#b7c2d8"/><path d="M940 374Q1010 323 1070 367T1180 350V403H940Z" fill="#87aa95"/><circle cx="1154" cy="290" r="13" fill="#fff2bd"/><image href={stickers.yidle} x="967" y="292" width="105" height="105"/><image href={stickers.bidle} x="1052" y="292" width="105" height="105"/><text x="1058" y="284" fontSize="10" fill="#fff" textAnchor="middle">BUBU TV</text></g>}</g>
 <g data-furniture="lamp"><image href={art.lamp.src} x="157" y="145" width="249" height="330" preserveAspectRatio="none" style={{filter:lightsOn?'none':'brightness(.55)'}}/>{lightsOn&&<ellipse cx="347" cy="244" rx="85" ry="80" fill="url(#vl-halo)" opacity=".33"/>}</g>
 <g data-furniture="sofa"><image href={art.sofa.src} x="122" y="344" width="575" height="259" preserveAspectRatio="none"/></g>
 <g data-furniture="plant"><image href={art.plant.src} x="22" y="333" width="162" height="225" preserveAspectRatio="xMidYMax meet"/>{active==='plant'&&<g fill="#a7d3df">{[75,91,107].map(x=><path key={x} d={'M'+x+' 460q-7 13 0 16q7-3 0-16'}/>)}</g>}</g>
 <g data-furniture="table"><image href={art.table.src} x="557" y="551" width="357" height="137" preserveAspectRatio="none"/></g>
 <g data-furniture="flowers"><image href={art.flowers.src} x="710" y="490" width="80" height="93" preserveAspectRatio="xMidYMax meet"/></g>
 </g>:<g className="living-vector-fallback"> <path d="M302 86H954" stroke="#8a7463" strokeWidth="5" strokeLinecap="round"/>
 <path d="M304 88H379Q355 227 382 312L405 443Q351 459 304 446Z M954 88H879Q903 227 876 312L853 443Q907 459 954 446Z" fill="url(#vl-curtain)" stroke="#c4aa9b" strokeWidth="1"/>
 {[318,333,348,363].map(x=><g key={x} opacity=".4" stroke="#a9897a" strokeWidth="2" fill="none"><path d={'M'+x+' 90q-8 140 9 220l10 133'}/><path d={'M'+(1258-x)+' 90q8 140-9 220l-10 133'}/></g>)}
 <g filter="url(#vl-shadow)"><rect x="153" y="132" width="128" height="101" rx="3" fill="#a88669"/><rect x="160" y="139" width="114" height="87" fill="#f3eadb"/><path d="M165 215l38-39 28 25 19-28 18 42Z" fill="#a6b59e"/><circle cx="252" cy="155" r="8" fill="#dfb47e"/></g>
 <g filter="url(#vl-shadow)"><path d="M936 126h211v281H936Z" fill="#d9c7b3"/>{Array.from({length:18},(_,i)=><path key={i} d={'M'+(938+i*12)+' 128v277'} stroke="#a98d71" strokeWidth="3" opacity=".62"/>)}<path d="M916 418h254l19 25H901Z" fill="#e6d4bc"/><path d="M901 443h288v69H901Z" fill="url(#vl-wood)"/>{[909,1001,1094].map(x=><g key={x}><rect x={x} y="450" width="86" height="54" rx="3" fill="#d2b08f"/><path d={'M'+(x+32)+' 463h24'} stroke="#8c6e54" strokeWidth="2.5"/></g>)}<rect x="921" y="262" width="254" height="144" rx="7" fill="#23252a"/><rect x="928" y="269" width="240" height="130" rx="3" fill={tv?'#a7cbd4':'url(#vl-tv)'}/>{tv?<><circle cx="1121" cy="294" r="15" fill="#ffedb5"/><path d="M928 372q66-78 130 0q60-62 110-10v37H928Z" fill="#87aa87"/><text x="1048" y="329" textAnchor="middle" fontSize="18" fill="#fff8ea">OUR LITTLE HOME</text></>:<path d="M934 276h96l-96 75Z" fill="#fff" opacity=".06"/>}<circle cx="1048" cy="403" r="2" fill={tv?'#8ebf91':'#c58c82'}/></g>
 <ellipse cx="633" cy="596" rx="505" ry="99" fill="#866b56" opacity=".16" filter="url(#vl-blur)"/><path d="M245 505Q636 467 1020 508L1120 668Q640 715 144 668Z" fill="#c9ac98"/><path d="M263 514Q634 482 1004 517L1091 658Q640 697 173 658Z" fill="#e9d7c4"/><path d="M263 514Q634 482 1004 517L1091 658Q640 697 173 658Z" fill="url(#vl-weave)"/><path d="M195 651Q640 685 1071 651" stroke="#bfa18e" strokeWidth="2" fill="none"/>
 <g filter="url(#vl-shadow)"><ellipse cx="380" cy="548" rx="236" ry="26" fill="#715641" opacity=".18"/><path d="M167 420L205 358H556L604 420V530H167Z" fill="url(#vl-fabric)" stroke="#b5a08d" strokeWidth="2"/><path d="M203 358Q208 345 238 345H532Q558 345 561 358L588 432H178Z" fill="url(#vl-fabric)"/>
 {[208,326,444].map((x,i)=><g key={x}><rect x={x} y="366" width="113" height="83" rx="22" fill="url(#vl-fabric)" stroke="#c6b19e"/><path d={'M'+(x+12)+' 385q42-10 87 0'} stroke="#fff8ed" opacity=".7" fill="none"/><path d={'M'+x+' 440h113l23 44H'+(x-22)+'Z'} fill="#f4e5d5" stroke="#c5b19e" strokeWidth="1.5"/></g>)}
 <rect x="173" y="482" width="427" height="47" rx="12" fill="url(#vl-fabric)"/><rect x="173" y="482" width="427" height="47" rx="12" fill="url(#vl-weave)"/>
 <path d="M154 419q2-27 29-29h13q25 0 25 25v91q0 23-24 23h-19q-25 0-25-25Z M555 419q2-27 29-29h13q25 0 25 25v91q0 23-24 23h-19q-25 0-25-25Z" fill="url(#vl-fabric)" stroke="#c0ac98" strokeWidth="1.5"/>
 <rect x="183" y="529" width="17" height="17" rx="3" fill="#806247"/><rect x="579" y="529" width="17" height="17" rx="3" fill="#806247"/>
 {[{x:246,y:420,r:-12},{x:518,y:420,r:11}].map(({x,y,r})=><g key={x} transform={'translate('+x+' '+y+') rotate('+r+')'}><rect x="-34" y="-29" width="68" height="58" rx="13" fill="url(#vl-pink)" stroke="#bd8986"/><path d="M-25-21H25M-25 21H25" stroke="#f5d4cb" fill="none"/></g>)}
 <path d="M360 442q38-6 70 0l12 48-76 1Z" fill="#c3cdb4"/><path d="M372 449l8 39m8-40 8 40m8-40 8 40" stroke="#e4e7d5" strokeWidth="2"/>
 </g>
 <g filter="url(#vl-shadow)"><ellipse cx="702" cy="654" rx="154" ry="19" fill="#79604c" opacity=".23"/><path d="M586 598l-8 50h12l16-47M798 598l11 50h-12l-17-47" fill="#937151"/><ellipse cx="697" cy="596" rx="150" ry="43" fill="#a88161"/><ellipse cx="697" cy="586" rx="150" ry="43" fill="#f6efe2" stroke="#c2ac94" strokeWidth="1.5"/><path d="M572 578q66-37 104 13t146-9M626 552q22 27 68 30t55 32" fill="none" stroke="#c8b9ad" strokeWidth="1.4" opacity=".5"/><ellipse cx="651" cy="587" rx="32" ry="12" fill="#e0d2bf"/>{[634,650,666].map(x=><circle key={x} cx={x} cy="584" r="8" fill="#ba8656"/>)}<ellipse cx="739" cy="593" rx="22" ry="8" fill="#e6d1c6"/><path d="M722 564h28l-3 23q-12 7-22 0Z" fill="#e6bdb5"/><ellipse cx="736" cy="564" rx="14" ry="5" fill="#926649"/><path d="M750 569q15-3 11 8q-3 4-12 3" fill="none" stroke="#bc8f83" strokeWidth="3"/><path d="M730 553q-7-9 1-17M740 553q-7-9 1-17" stroke="#fff8ee" fill="none" strokeWidth="2" opacity=".7"/></g>
 <g transform="translate(90 496)" filter="url(#vl-shadow)"><ellipse cy="58" rx="40" ry="9" fill="#8b6d55" opacity=".3"/><path d="M-31 6H31L24 55Q0 64-24 55Z" fill="#b68f73"/><ellipse cy="6" rx="31" ry="9" fill="#96715a"/>{[-50,-30,-12,10,30,50].map((x,i)=><g key={x}><path d={'M0 4Q'+x+' -50 '+x+' '+(-95-i%3*15)} stroke="#60734f" strokeWidth="3" fill="none"/><ellipse cx={x} cy={-98-i%3*15} rx="17" ry="35" transform={'rotate('+(x*.75)+' '+x+' '+(-98-i%3*15)+')'} fill="url(#vl-leaf)"/></g>)}{active==='plant'&&[-22,0,22].map(x=><path key={x} d={'M'+x+' -24q-8 11 0 13q8-2 0-13'} fill="#a7d3df"/>)}</g>
 <g transform="translate(661 418)"><ellipse cy="71" rx="27" ry="7" fill="#8a6c52" opacity=".2"/><path d="M0 70v-172" stroke="#9c7854" strokeWidth="4"/><ellipse cy="69" rx="23" ry="5" fill="#b29373"/><ellipse cy="-100" rx="83" ry="68" fill="url(#vl-halo)" opacity={night?.95:.45}/><path d="M-22-125h44l20 52h-84Z" fill="#e9d7b6" stroke="#c1a782"/><ellipse cy="-73" rx="42" ry="5" fill="#fff0bc"/></g></g>}
 {!lightsOn&&<rect width="1280" height="720" fill="#211e33" opacity={night?.46:.16}/>}
 {!night&&weather==='clear'&&<path d="M370 422H900L1050 720H455Z" fill="#fff6d2" opacity=".10" pointerEvents="none"/>}
 </svg>
}

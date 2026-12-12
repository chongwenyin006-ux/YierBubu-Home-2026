import React from 'react';
// x, y, width, height, interaction x/y in percentage of each room.
export const spaceLayouts={
entry:[['shoe',18,51,25,48,19,82],['door',52,40,26,70,52,80],['umbrella',82,60,18,36,80,82]],
dining:[['dining',50,65,52,48,50,88],['cabinet',15,43,23,58,16,82],['plant',88,49,16,38,84,82]],
laundry:[['washer',29,53,25,53,29,83],['washer',57,53,25,53,57,83],['cabinet',85,46,20,64,82,83]],
guestbath:[['sink',17,54,27,42,19,81],['toilet',49,57,22,43,49,83],['shower',81,39,30,70,79,82]],
bath:[['tub',45,63,48,42,45,85],['sink',15,50,23,40,18,82],['shower',83,38,29,69,81,82]],
closet:[['wardrobe',27,41,38,70,27,81],['mirror',60,44,23,64,60,80],['cabinet',87,53,20,45,84,81]],
toys:[['shelf',18,42,28,64,19,82],['horse',49,61,26,37,49,86],['table',81,64,26,32,79,85]],
memories:[['photos',52,35,44,46,51,80],['table',55,75,27,25,54,88],['sofa',17,61,29,30,22,85]],
balcony:[['swing',25,53,35,57,26,82],['plant',89,52,18,39,85,83],['table',65,70,28,27,64,86]],
front:[['gate',50,35,42,57,50,81],['car',76,67,35,36,72,86],['plant',13,51,22,41,17,83]],
garden:[['greenhouse',23,37,40,58,25,81],['flowers',68,56,45,34,66,83],['bench',39,72,29,25,39,87]],
pool:[['pool',48,61,65,58,49,87],['chair',85,42,25,31,83,83],['plant',12,40,16,36,15,82]],
bbq:[['grill',23,57,26,45,25,83],['dining',64,64,46,42,63,87],['plant',91,41,15,36,86,83]],
play:[['slide',25,51,37,52,27,83],['swing',71,50,42,57,69,83],['flowers',87,76,20,22,83,87]]
};
const wet=['guestbath','bath','laundry'],out=['front','garden','pool','bbq','play','balcony'];
export default function SpaceScene({room,night=false}){const outside=out.includes(room),bath=wet.includes(room),color={entry:'#f2dbc0',dining:'#f4d4b8',laundry:'#e6ddd0',guestbath:'#dce7de',bath:'#e3dce6',closet:'#f2d4db',toys:'#f5d2c0',memories:'#f3d4bd'}[room]||'#f2d8bb';return <svg className="detailed-art space-art" viewBox="0 0 1200 630" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="space-sky" x2="0" y2="1"><stop stopColor={night?'#596b90':'#b9dbe9'}/><stop offset="1" stopColor={night?'#c2b0c4':'#ffe2c0'}/></linearGradient><pattern id="space-tiles" width="72" height="55" patternUnits="userSpaceOnUse"><rect width="72" height="55" fill={color}/><path d="M0 0H72V55" fill="none" stroke="#b6b4a8" strokeWidth="1.4" opacity=".55"/></pattern><linearGradient id="space-ground" x2="0" y2="1"><stop stopColor={outside?'#a8c48d':'#d6ac83'}/><stop offset="1" stopColor={outside?'#c7d9a0':'#f2d2aa'}/></linearGradient></defs>
<rect width="1200" height="630" fill={outside?'url(#space-sky)':bath?'url(#space-tiles)':color}/>
{outside?<><circle cx="980" cy="95" r="37" fill="#fff1ba"/><path d="M0 340Q150 180 320 320T640 300T960 315T1200 290V480H0Z" fill="#9cbe83"/>{[85,235,405,760,935,1110].map((x,i)=><g key={x}><path d={'M'+x+' 365v-85'} stroke="#ac8868" strokeWidth="10"/><circle cx={x} cy={265+i%2*15} r="58" fill={i%2?'#e2aeb7':'#abc688'}/><circle cx={x-19} cy={251+i%2*15} r="28" fill={i%2?'#f2c3c8':'#c6d9a5'}/></g>)}<path d="M0 363H1200" stroke="#f7e6cd" strokeWidth="12"/>{Array.from({length:21},(_,i)=><rect key={i} x={i*60} y="329" width="18" height="88" rx="5" fill="#fff0d8" stroke="#c6b195" strokeWidth="1.5"/>)}<rect y="410" width="1200" height="220" fill="url(#space-ground)"/>{room==='front'||room==='balcony'?<path d="M435 410H785L1000 630H210Z" fill="#e7cbb0" stroke="#c7a68e" strokeWidth="3"/>:<>{Array.from({length:17},(_,i)=><g key={i}><circle cx={(i*137)%1200} cy={435+(i*43)%195} r="4" fill="#fff2be"/><path d={'M'+((i*137)%1200)+' '+(435+(i*43)%195)+'v8'} stroke="#7c9e62" strokeWidth="2"/></g>)}</>}</>:<><path d="M0 0H1200V28H0Z" fill="#c99c77"/><path d="M0 29H1200" stroke="#fff2dc" strokeWidth="5"/><rect x="420" y="61" width="360" height="190" rx="8" fill="url(#space-sky)" stroke="#c69b75" strokeWidth="10"/><path d="M600 65V248M425 156H775" stroke="#fff3d9" strokeWidth="7"/><path d="M430 223Q510 150 600 225T770 215V245H430Z" fill="#a9bf8b"/><path d="M0 422H1200V438H0Z" fill="#b58a68"/><rect y="438" width="1200" height="192" fill={bath?'url(#space-tiles)':'url(#space-ground)'}/>{!bath&&Array.from({length:12},(_,i)=><path key={i} d={'M'+(i*104)+' 438L'+(i*145-210)+' 630'} stroke="#b58b69" opacity=".5" strokeWidth="2"/>)}<ellipse cx="600" cy="540" rx="320" ry="57" fill={bath?'#c3d9d1':'#e9b6ad'} stroke="#fff0dd" strokeWidth="5"/>{[230,970].map(x=><g key={x}><path d={'M'+x+' 0V40'} stroke="#98765c" strokeWidth="3"/><path d={'M'+(x-25)+' 40h50l18 34h-86Z'} fill="#f7d59b" stroke="#a37a5e" strokeWidth="2"/></g>)}</>}
</svg>}

import React from 'react';
const paths={
living:<><rect x="4" y="11" width="24" height="12" rx="4" fill="#e9a6a3"/><rect x="7" y="7" width="18" height="10" rx="4" fill="#f3c8bc"/><path d="M4 15v10m24-10v10M8 20h16"/><rect x="2" y="13" width="6" height="10" rx="3" fill="#f3c8bc"/><rect x="24" y="13" width="6" height="10" rx="3" fill="#f3c8bc"/></>,
kitchen:<><path d="M7 13h18v12H7z" fill="#e8b885"/><path d="M5 13h22M9 11h14l-3-5h-8z" fill="#f7d5a6"/><path d="M4 16H2m26 0h2M13 3q-3-3 0-5m6 5q-3-3 0-5"/></>,
bedroom:<><rect x="4" y="8" width="24" height="17" rx="3" fill="#d6a17d"/><rect x="6" y="10" width="20" height="9" rx="3" fill="#fff2de"/><path d="M6 16h20v9H6z" fill="#eab1b4"/><path d="M6 20h20M12 16v9m8-9v9M4 25v3m24-3v3"/></>,
study:<><rect x="6" y="5" width="20" height="16" rx="3" fill="#9cbbc9"/><path d="M3 23h26l2 4H1z" fill="#e0b48d"/><path d="M9 8h14v10H9z" fill="#d5e9e7"/><path d="M13 24h6"/></>,
game:<><path d="M7 9h18q4 0 6 13q0 5-5 4l-7-6h-6l-7 6q-5 1-5-4Q3 9 7 9Z" fill="#d9b6dc"/><path d="M10 12v8m-4-4h8"/><circle cx="23" cy="14" r="1.6" fill="#9c728e"/><circle cx="26" cy="18" r="1.6" fill="#9c728e"/></>,
garage:<><path d="M5 17l4-8h14l4 8v9H5z" fill="#efb0a7"/><path d="M10 10h12l3 7H7z" fill="#b5d9df"/><rect x="2" y="17" width="28" height="8" rx="4" fill="#efb0a7"/><circle cx="8" cy="22" r="2.5" fill="#fff2b5"/><circle cx="24" cy="22" r="2.5" fill="#fff2b5"/><path d="M6 26v3m20-3v3"/></>,
garden:<><path d="M16 17v12M16 23q-12-10-12-2q3 6 12 5m0-3q12-10 12-2q-3 6-12 5" fill="#a8c58b"/><g fill="#eaa7ac"><ellipse cx="16" cy="6" rx="4" ry="7"/><ellipse cx="9" cy="11" rx="6" ry="4" transform="rotate(-30 9 11)"/><ellipse cx="23" cy="11" rx="6" ry="4" transform="rotate(30 23 11)"/><ellipse cx="12" cy="17" rx="4" ry="6" transform="rotate(30 12 17)"/><ellipse cx="20" cy="17" rx="4" ry="6" transform="rotate(-30 20 17)"/></g><circle cx="16" cy="12" r="4" fill="#f9d786"/></>,
more:<><circle cx="6" cy="16" r="3" fill="#c7937d"/><circle cx="16" cy="16" r="3" fill="#c7937d"/><circle cx="26" cy="16" r="3" fill="#c7937d"/></>,
heart:<path d="M16 27C9 20 2 16 3 9q2-8 13 0q11-8 13 0c1 7-6 11-13 18Z" fill="#eda5ac"/>,
kiss:<><path d="M3 17q7-13 13-7q6-6 13 7q-13 16-26 0Z" fill="#e894a1"/><path d="M3 17q13 4 26 0" fill="none"/></>,
feed:<><path d="M6 12q-2 11 10 17q12-6 10-17q-2-8-10-5q-8-3-10 5Z" fill="#e79c95"/><path d="M16 8l-5-5m5 5 5-5m-5 5V2" stroke="#8ca46b"/><path d="M11 15l1 1m10-1 1 1m-7 5 1 1" stroke="#fff6df"/></>,
pat:<><path d="M9 16V5q0-4 4-1v10V3q2-3 5 0v11V5q3-3 5 1v10l2-6q4-2 4 2l-3 11q-3 7-11 6q-9-1-10-7L2 15q2-3 7 1Z" fill="#f4d0ae"/></>,
sleep:<><path d="M24 3Q9 12 22 25Q5 31 3 16Q3 4 24 3Z" fill="#f6d28b"/><path d="M24 8v7m-3-4h6M29 2v4m-2-2h4" stroke="#b58e57"/></>,
tv:<><rect x="3" y="7" width="26" height="19" rx="4" fill="#bf9a85"/><rect x="6" y="10" width="20" height="13" rx="2" fill="#bfd3d9"/><path d="M11 2l5 5 5-5M11 29h10"/></>,
send:<><path d="M3 4l27 12L3 28l5-12Z" fill="#e7a4a0"/><path d="M8 16h15"/></>,
chat:<><path d="M4 5h24v19H15l-8 5v-5H4z" fill="#f0c5b1"/><path d="M9 12h14M9 17h10"/></>
};
export default function HomeIcon({kind}){return <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="#956954" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[kind]||paths.heart}</svg>}

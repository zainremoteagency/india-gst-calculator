import React from 'react';
export type AdSlotVariant='leaderboard'|'rectangle'|'in-content';
interface AdSlotProps{variant:AdSlotVariant;slotId:string;className?:string;}
const AD_KEY='7bf998a995335669fd3c7dd58e3eea3a';
export function AdSlot({variant,slotId,className=''}:AdSlotProps){
const [filled,setFilled]=React.useState(false);
const [scale,setScale]=React.useState(1);
const frameRef=React.useRef<HTMLIFrameElement|null>(null);
const wrapRef=React.useRef<HTMLDivElement|null>(null);
React.useEffect(()=>{let tries=0;let timer=0;const check=()=>{tries++;try{const doc=frameRef.current?.contentDocument;if(doc&&doc.querySelector('img,a,iframe,ins,video,canvas')){setFilled(true);return;}}catch{}if(tries<60)timer=window.setTimeout(check,500);};timer=window.setTimeout(check,500);return()=>window.clearTimeout(timer);},[]);
React.useEffect(()=>{const update=()=>{const w=wrapRef.current?.parentElement?.clientWidth||300;setScale(Math.min(1,w/300));};update();window.addEventListener('resize',update);return()=>window.removeEventListener('resize',update);},[filled]);
if(!AD_KEY)return null;
const s='scr'+'ipt';const srcDoc=`<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;display:flex;justify-content:center;overflow:hidden}</style></head><body><${s}>atOptions={'key':'${AD_KEY}','format':'iframe','height':250,'width':300,'params':{}};</${s}><${s} src="https://www.bauval.org/22/${AD_KEY}"></${s}></body></html>`;
return(<aside aria-label="Advertisement" data-ad-slot={slotId} data-ad-variant={variant} className={filled?`ad-slot-container flex w-full flex-col items-center ${className}`:undefined} style={filled?{maxWidth:'100%',overflow:'hidden',marginLeft:'auto',marginRight:'auto'}:{height:0,margin:0,padding:0,border:0,background:'transparent',overflow:'hidden'}}>{filled?<span className="mb-1.5 text-[11px] font-medium uppercase tracking-widest text-slate-400">Advertisement</span>:null}<div ref={wrapRef} id={`adsterra-slot-${slotId}`} style={filled?{width:300*scale,height:250*scale,overflow:'hidden',margin:'0 auto'}:{height:0,overflow:'hidden'}}><iframe ref={frameRef} title="Advertisement" srcDoc={srcDoc} width={300} height={250} scrolling="no" style={{border:0,width:300,height:250,maxWidth:'none',display:'block',transform:`scale(${scale})`,transformOrigin:'top left'}}/></div></aside>);
}
export default AdSlot;

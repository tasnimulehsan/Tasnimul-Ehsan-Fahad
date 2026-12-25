'use client'
import { useEffect } from 'react'
export function Fx(){
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('sr-in');io.unobserve(e.target)}}),{threshold:.12})
  document.querySelectorAll('.sr').forEach(el=>io.observe(el))
  // counters
  const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target as HTMLElement;const end=+(el.dataset.count||0);if(reduced){el.textContent=String(end);return}const t0=performance.now();const tick=(t:number)=>{const p=Math.min(1,(t-t0)/1200);el.textContent=String(Math.round(end*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.4})
  document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el))
  const header=document.querySelector('header.site-header')
  const onScroll=()=>header?.classList.toggle('scrolled',scrollY>24)
  onScroll();addEventListener('scroll',onScroll,{passive:true})
  const fine=matchMedia('(pointer:fine)').matches
  const glow=document.querySelector('.cursor-glow') as HTMLElement|null
  let raf=0
  const onMove=(e:PointerEvent)=>{
    if(glow&&fine&&!reduced){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{glow.style.transform=`translate(${e.clientX-260}px,${e.clientY-260}px)`;glow.style.opacity='1'})}
    const card=(e.target as HTMLElement).closest?.('.spot') as HTMLElement|null
    if(card){const r=card.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;card.style.setProperty('--mx',x+'px');card.style.setProperty('--my',y+'px');
      if(fine&&!reduced)card.style.transform=`perspective(900px) rotateX(${((y/r.height)-.5)*-5}deg) rotateY(${((x/r.width)-.5)*5}deg) translateY(-4px)`}
    const btn=(e.target as HTMLElement).closest?.('.magnetic') as HTMLElement|null
    if(btn&&fine&&!reduced){const r=btn.getBoundingClientRect();btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.14}px,${(e.clientY-r.top-r.height/2)*.22}px)`}
  }
  const onOut=(e:PointerEvent)=>{const card=(e.target as HTMLElement).closest?.('.spot') as HTMLElement|null;if(card)card.style.transform='';const btn=(e.target as HTMLElement).closest?.('.magnetic') as HTMLElement|null;if(btn)btn.style.transform=''}
  addEventListener('pointermove',onMove,{passive:true});addEventListener('pointerout',onOut,{passive:true})
  return ()=>{io.disconnect();cio.disconnect();removeEventListener('scroll',onScroll);removeEventListener('pointermove',onMove);removeEventListener('pointerout',onOut)}
 },[])
 return <div className="cursor-glow" aria-hidden />
}
export function WordCycle({words}:{words:string[]}){
 return <span className="word-cycle" aria-label={words.join(', ')}>{words.map((w,i)=><span key={w} className="gradient-text" style={{animationDelay:`${i*2.6}s`}} aria-hidden={i>0}>{w}</span>)}</span>
}

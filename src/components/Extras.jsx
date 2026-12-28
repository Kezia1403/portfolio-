import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from './Icons.jsx';

export function Entrance() {
  return <div className="entrance" aria-hidden="true"><span>loading portfolio_</span></div>;
}
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return show ? <button className="totop" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={20} /></button> : null;
}
// A soft ring that trails the pointer. The normal cursor stays visible.
export function CursorRing() {
  const ref = useRef(null);
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let x = -100, y = -100, cx = -100, cy = -100, raf;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      ref.current?.classList.add('on');
      ref.current?.classList.toggle('over', !!e.target.closest?.('a,button'));
    };
    const tick = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      if (ref.current) ref.current.style.transform = `translate(${cx}px, ${cy}px)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move); tick();
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="cursor" aria-hidden="true" />;
}

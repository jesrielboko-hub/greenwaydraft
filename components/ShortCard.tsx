'use client';
import Image from 'next/image'; import {useState} from 'react'; import {Play} from 'lucide-react'; import type {Short} from '../lib/youtube';

// Shows a vertical thumbnail; YouTube's player only loads once someone presses play.
export default function ShortCard({short}:{short:Short}){
  const [playing,setPlaying]=useState(false);
  const [thumb,setThumb]=useState(`https://i.ytimg.com/vi/${short.id}/oar2.jpg`);
  const date=new Date(short.published).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'America/New_York'});
  return <article className="short-card">
    <div className="short-frame">{playing
      ?<iframe src={`https://www.youtube-nocookie.com/embed/${short.id}?autoplay=1&rel=0&playsinline=1`} title={short.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>
      :<button type="button" className="short-play" onClick={()=>setPlaying(true)} aria-label={`Play: ${short.title}`}>
        <Image src={thumb} alt="" fill sizes="(max-width:640px) 50vw,(max-width:980px) 33vw,270px" onError={()=>setThumb(`https://i.ytimg.com/vi/${short.id}/hqdefault.jpg`)}/>
        <span className="short-play-icon" aria-hidden="true"><Play size={22} fill="currentColor"/></span>
      </button>}
    </div>
    <div className="short-body"><time dateTime={short.published}>{date}</time><h3>{short.title}</h3><a href={`https://www.youtube.com/shorts/${short.id}`} target="_blank" rel="noopener noreferrer" className="link">WATCH ON YOUTUBE ↗</a></div>
  </article>
}

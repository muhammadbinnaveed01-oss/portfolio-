import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaReact, FaNodeJs, FaGithub, FaWordpress } from "react-icons/fa";
import { SiMongodb, SiPostgresql, SiTailwindcss, SiVercel, SiExpress, SiJavascript } from "react-icons/si";
import ParticlePortrait from "../Component/ParticlePortrait.jsx";
import SEO from "../Component/SEO";
import { work } from "../content/work";
import "./about.css";

const compactQuery="(max-width: 800px), (max-height: 520px)";
const stops = [
  ["Iron Man", "Introduction", "Muhammad Bin Naveed"],
  ["Spider-Man", "Experience", "Work experience"],
  ["Loki", "Education", "Education & training"],
  ["Ant-Man", "Projects", "Three projects to explore"],
  ["James Rogers", "Toolkit", "Tools Muhammad uses"],
  ["Thor", "Services", "Why hire Muhammad?"],
  ["Magneto", "Portrait", "Your turn in the studio"]
];
const tools = [
  [FaReact,"React","#61dafb"],[SiJavascript,"JavaScript","#f7df1e"],
  [FaNodeJs,"Node.js","#8aed9b"],[SiExpress,"Express","#fff"],
  [SiMongodb,"MongoDB","#55df91"],[SiPostgresql,"PostgreSQL","#9fcaff"],
  [SiTailwindcss,"Tailwind","#5ceafa"],[FaWordpress,"WordPress","#90caed"],
  [FaGithub,"GitHub","#fff"],[SiVercel,"Vercel","#fff"]
];
const examples = ["Click2Print","IQX World","FamilyCon 2026"].map(name=>work.find(p=>p.name===name));

function Dialogue({index, active, open}) {
  switch(index){
    case 0: return <div className="meetNaveed">
      <img src="/portrait-320.webp" width="320" height="320" alt="Muhammad Bin Naveed in a blue suit"/>
      <p>Meet Muhammad, a full-stack developer and computer science student in Lahore, Pakistan. He builds React websites, automates routine work and helps people find businesses through search.</p>
      <small>Scroll to walk with Doctor Doom ↓</small>
    </div>;
    case 1: return <>
      <p><b>IQX Intelligence Quotient · Oct 2026–present</b><br/>Part-time full-stack developer in Lahore. He builds React interfaces and REST APIs, works with MongoDB and PostgreSQL, and automates tasks with Google Apps Script.</p>
      <p><b>Click2Print · Joined Oct 2025</b><br/>As a MERN intern he connected over 30 pages of print options, pricing and samples to custom quote requests.</p>
    </>;
    case 2: return <>
      <table><thead><tr><th>Programme</th><th>Institution</th><th>Result</th></tr></thead>
      <tbody>
        <tr><td>BSCS</td><td>Government College University, Faisalabad</td><td>2024–28 (expected)</td></tr>
        <tr><td>MERN</td><td>EVS, Lahore</td><td>Certified Jan 2026</td></tr>
        <tr><td>FSc</td><td>Fazaia Inter College, Minhas</td><td>A+ · 2024</td></tr>
        <tr><td>Matric</td><td>Fazaia Degree College</td><td>A+ · 2021</td></tr>
      </tbody></table>
      <small>Semester results out of 4 · 3.40 / 3.37 / 3.00 / 3.38</small>
    </>;
    case 3: return <>
      <div className="tourProjects">{examples.map(p=><a key={p.name} href={p.url} target="_blank" rel="noreferrer">
        <img src={p.preview} width="240" height="150" loading="lazy" alt={p.name+" homepage"}/>{p.name} ↗
      </a>)}</div>
      <p>Compare packaging, brief a web team or register for a medical conference. Each site gives visitors a clear next step.</p>
      <Link to="/Project">All {work.length} projects →</Link>
    </>;
    case 4: return <div className="tourApps" data-play={active}>{tools.map(([Icon,name,color],i)=>
      <span key={name} style={{animationDelay:i*105+"ms"}}><Icon color={color}/>{name}</span>)}</div>;
    case 5: return <>
      <p>Need more enquiries? Muhammad can rebuild a confusing service page, connect the quote form to your team and automate follow-up tasks.</p>
      <p>He handles development and AI-augmented SEO, GEO and AEO together, so customers and search engines can read the same answers. Available in Pakistan, the UK and worldwide.</p>
      <a href="https://wa.me/923215081609">Hire on WhatsApp ↗</a> · <Link to="/Contact">Contact</Link> · <a href="https://www.linkedin.com/in/muhammad-bin-naveed-236409252">LinkedIn</a>
    </>;
    default: return <div className="tourFinal">
      {active && <ParticlePortrait preview/>}
      <div><p>Watch 15,000 particles form Muhammad’s portrait. Try your own photo without sending it to a server.</p>
      <button type="button" onClick={open}>Add your image</button></div>
    </div>;
  }
}

export default function About(){
  const track=useRef(null), canvas=useRef(null), bubble=useRef(null), popup=useRef(null);
  const [active,setActive]=useState(0);
  const [compact,setCompact]=useState(false);
  useEffect(()=>{
    const query=matchMedia(compactQuery);
    const update=()=>setCompact(query.matches);
    update();
    query.addEventListener("change",update);
    return ()=>query.removeEventListener("change",update);
  },[]);
  const [upload,setUpload]=useState(false);
  useEffect(()=>{
    if(compact || matchMedia(compactQuery).matches)return;
    let disposed=false, scene, frame;
    const root=track.current, view=canvas.current, panel=bubble.current;
    function sync(){
      frame=null;
      const distance=Math.max(1,root.offsetHeight-view.parentElement.clientHeight);
      const progress=Math.max(0,Math.min(1,-root.getBoundingClientRect().top/distance))*stops.length;
      if(scene)scene.seek(progress);
      else setActive(Math.min(stops.length-1,Math.floor(progress+.275)));
    }
    function schedule(){frame??=requestAnimationFrame(sync)}
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    sync();
    import("../Component/journeyScene").then(({mountRoom})=>{
      if(disposed)return;
      scene=mountRoom(view,stops,bubble.current,setActive);
      sync();
    }).catch(()=>{root.dataset.fallback="true"});
    return ()=>{
      disposed=true;
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      scene?.dispose();
      panel.style.removeProperty("visibility");
      delete root.dataset.fallback;
    };
  },[compact]);
  return <div className="aboutWorld">
    <SEO page="about"/>
    <div className="tourTrack" ref={track}>
      <section className="tourStage" aria-label="About Muhammad Bin Naveed">
        {!compact && <canvas ref={canvas} aria-label="Doctor Doom walks silently between seven guides"/>}
        <div ref={bubble} className="speech" aria-live={compact?"off":"polite"}>
          {stops.map(([name,label,title],i)=><article key={label} data-active={active===i}>
            <span className="guideBadge" style={{backgroundImage: "url(/guide-"+(i+1)+".webp)"}} aria-hidden="true"/>
            <div className="speaker">{name} <span>0{i+1} / 07</span></div>
            {i===0?<h1>{title}</h1>:<h2>{title}</h2>}
            <Dialogue index={i} active={compact||active===i} open={()=>{setUpload(true);popup.current.showModal()}}/>
          </article>)}
        </div>
      </section>
    </div>
    <dialog ref={popup} className="photoPopup" aria-label="Create your particle portrait" data-lenis-prevent="" onClose={()=>setUpload(false)}>
      <button className="dismiss" onClick={()=>popup.current.close()}>Close ×</button>
      <h2>Make a particle portrait</h2>
      <p>Choose a photo from your device. It stays in your browser.</p>
      {upload && <ParticlePortrait/>}
    </dialog>
  </div>;
}

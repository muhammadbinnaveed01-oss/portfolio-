import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Aperture, Bot, Maximize, Minimize, Pause, Play, X } from "lucide-react";
import { Link } from "react-router-dom";
import ParticlePortrait from "../Component/ParticlePortrait.jsx";
import SEO from "../Component/SEO";
import { work } from "../content/work";
import "./about.css";

const chapters = [
  {
    label: "Lahore", date: "Lahore, Pakistan",
    title: "Muhammad Bin Naveed",
    text: "I’m a full-stack developer at IQX and a computer science student. I build websites for people with a job to do, whether they’re comparing print options, planning a conference visit or checking a document.",
    detail: "I work across React, Node.js and search marketing. My favourite part is following a customer’s question all the way from a Google search to the form that reaches the right person."
  },
  {
    label: "School", date: "2019 — 2024",
    title: "My first pages",
    text: "I finished matriculation at Fazaia Degree College in October 2021 and FSc at Fazaia Inter College, PAF Base Minhas, in October 2024. I earned an A+ at both schools.",
    detail: "My first tools for the web were HTML, CSS and JavaScript. I started with the parts I could see on the screen. Learning React made me curious about where the data came from."
  },
  {
    label: "University", date: "October 2024 — expected 2028",
    title: "Studying computer science",
    text: "I’m pursuing a BS in Computer Science at Government College University, Faisalabad. I also studied web and multimedia management at Rise Group of Colleges in Lahore.",
    detail: "Alongside my degree, I started learning how an interface, an API and a database fit together. Today I use MongoDB for documents and PostgreSQL when I need to connect records such as customers, orders and payments.",
    marks: ["3.40","3.37","3.00","3.38"]
  },
  {
    label: "Click2Print", date: "October 2025 · Lahore",
    title: "Building a quote request flow",
    text: "I joined Click2Print.pk on site as a MERN stack web development intern. I built responsive pages with React and Tailwind CSS, connected them to APIs and worked on authentication and deployment.",
    detail: "A print customer can describe a box without knowing the name of its material or finish. I connected more than 30 pages of services, samples and pricing to quote requests. React handles the interface and PHP processes the request.",
    project: "Click2Print"
  },
  {
    label: "EVS", date: "25 January 2026",
    title: "Completing my MERN training",
    text: "I earned my Full Stack Web Development certification at EVS Professional Training Institute in Lahore. The programme ran from October 2024 to January 2026, overlapping with my degree and internship.",
    detail: "I learned to build React interfaces, write APIs with Express and Node.js, store data in MongoDB and deploy the result. I used that stack for the original Faiz Alam Faizi portfolio.",
    project: "Faiz Alam Faizi Portfolio"
  },
  {
    label: "IQX", date: "October 2026 — present",
    title: "Full-stack development at IQX",
    text: "I work part-time at IQX Intelligence Quotient in Lahore. My hybrid role covers responsive React interfaces, REST APIs and data modelling in MongoDB and PostgreSQL. I use Google Apps Script to automate recurring tasks.",
    detail: "For IQX World, I built a React site where UK clients can compare design, e-commerce and search services and send a brief to the Lahore team. PHP handles the enquiries. I manage changes in GitHub and deploy through Vercel, Hostinger and Namecheap.",
    project: "IQX World"
  },
  {
    label: "FamilyCon", date: "November 2026",
    title: "FamilyCon in Lahore",
    text: "For the 36th annual family medicine conference, I brought the dates, venue, programme and participation details together. Delegates could check session times before registering.",
    detail: "I also attended the FamilyCon 2026 launch ceremony and annual group photo with healthcare professionals and received a Certificate of Participation.",
    project: "FamilyCon 2026"
  },
  {
    label: "Search", date: "My current focus",
    title: "How people find my work",
    text: "I use AI to group the questions customers ask, then check those groups against what the business actually offers. A buyer comparing packaging materials needs examples. A buyer ready to order needs a quote form.",
    detail: "That distinction shapes my SEO, generative engine optimization (GEO) and answer engine optimization (AEO) work. I write direct answers, connect related pages and check that the HTML and structured data tell the same story before JavaScript runs."
  }
];
const last = chapters.length - 1;
const number = i => String(i + 1).padStart(2, "0");

const guests = ["Nova","Pip","Byte","Ink","Pixel","Echo","Pulse","Scout"];
const conversation = [
  ["I’m Orbit. Come meet Muhammad, a full-stack developer and computer science student in Lahore. Press Play for the tour, or drag me along the road.",
   "See Muhammad on the monitor? Open Portrait to watch 15,000 particles assemble his photo. You can even try your own."],
  ["Muhammad earned an A+ in matriculation at Fazaia Degree College and another A+ in FSc at Fazaia Inter College, PAF Base Minhas.",
   "He started with HTML, CSS and JavaScript. Once he could build a React interface, his next question was where the data behind it came from."],
  ["He’s studying for a BS in Computer Science at Government College University, Faisalabad. He also studied web and multimedia management at Rise Group of Colleges in Lahore.",
   "He’s balancing his degree with paid development work. His fourth semester result was 3.38 out of 4."],
  ["Muhammad joined Click2Print.pk as a MERN intern in Lahore. Imagine ordering custom boxes without knowing which material to ask for. Where would you start?",
   "With samples. He connected over 30 pages of options and prices to quote requests. React displays the choices and PHP handles the enquiry."],
  ["While studying and working, he completed his full-stack MERN certification at EVS Professional Training Institute in Lahore. Where did he use it?",
   "On the original Faiz Alam Faizi portfolio. He paired a React interface with an Express API running on Node.js and a MongoDB database."],
  ["Muhammad now works part-time at IQX Intelligence Quotient. His work covers React, REST APIs, PostgreSQL, MongoDB and Google Apps Script automation.",
   "One example is IQX World. UK clients can compare services and send a project brief directly to the Lahore team."],
  ["How do you help doctors plan a conference visit? For FamilyCon 2026, Muhammad brought session times, venue details and registration together.",
   "He also joined the launch ceremony and annual group photo in Lahore and received a Certificate of Participation."],
  ["Today Muhammad combines development with AI-augmented SEO, GEO and AEO. He groups customer questions by intent and checks the answers against the business’s actual services.",
   "He checks that search engines can read those answers in the HTML before JavaScript runs. That’s how this portfolio works, too. Ready to discuss your project?"]
];

function Journey() {
  const track = useRef(null);
  const stage = useRef(null);
  const screen = useRef(null);
  const engine = useRef(null);
  const portrait = useRef(null);
  const drag = useRef(null);
  const restore = useRef(false);
  const [beat, setBeat] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [mode, setMode] = useState("loading");
  const active = Math.floor(beat / 2);
  const reply = beat % 2 === 1;
  const chapter = chapters[active];
  const example = work.find(w => w.name === chapter.project);
  const finalBeat = last * 2 + 1;

  function align(index) {
    const el = track.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const distance = el.offsetHeight - stage.current.offsetHeight;
    const y = top + distance * index / last;
    if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
    else window.scrollTo({top: y, behavior: "instant"});
  }

  function visit(value, auto = false) {
    const next = Math.max(0, Math.min(finalBeat, value));
    if (!auto) setPlaying(false);
    setBeat(next);
    if (!expanded) align(Math.floor(next / 2));
  }

  function toggleScreen() {
    if (expanded) {
      if (document.fullscreenElement) document.exitFullscreen();
      else setExpanded(false);
      return;
    }
    setExpanded(true);
    // A fixed viewport also works on browsers without element fullscreen.
    stage.current.requestFullscreen?.().catch(() => {});
  }

  useEffect(() => {
    const canvas = screen.current;
    let disposed = false;
    import("../Component/journeyScene").then(({mountRoom}) => {
      if (disposed) return;
      engine.current = mountRoom(canvas, chapters.map(c => c.label));
      setMode("ready");
    }).catch(() => { if (!disposed) setMode("fallback"); });
    return () => {
      disposed = true;
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);

  useEffect(() => {
    engine.current?.seek(active, reply);
  }, [active, reply, mode]);

  useEffect(() => {
    if (expanded) {
      const exit = () => { if (!document.fullscreenElement) setExpanded(false); };
      const escape = e => {
        if (e.key === "Escape" && !portrait.current.open) exit();
      };
      document.addEventListener("fullscreenchange", exit);
      document.addEventListener("keydown", escape);
      return () => {
        document.removeEventListener("fullscreenchange", exit);
        document.removeEventListener("keydown", escape);
      };
    }
    const root = track.current;
    const view = stage.current;
    function sync() {
      const distance = root.offsetHeight - view.offsetHeight;
      if (!distance) return;
      const fraction = -root.getBoundingClientRect().top / distance;
      const index = Math.max(0,Math.min(last,Math.round(fraction * last)));
      setBeat(old => Math.floor(old/2) === index ? old : index*2);
      if (fraction > 1.03 || fraction < -.03) setPlaying(false);
    }
    if (restore.current) {
      restore.current = false;
      const index = Number(view.querySelector('input[type="range"]').value);
      align(index);
    } else sync();
    window.addEventListener("scroll",sync,{passive:true});
    return () => window.removeEventListener("scroll",sync);
  }, [expanded]);

  useEffect(() => {
    if (!playing) return;
    const words = conversation[active][Number(reply)].split(" ").length;
    const timer = setTimeout(() => {
      if (beat === finalBeat) setPlaying(false);
      else visit(beat + 1,true);
    }, Math.max(6500,words*310));
    return () => clearTimeout(timer);
  });

  function openPortrait(){
    setPlaying(false);
    portrait.current.showModal();
  }
  return <>
    <div className="tourTrack" ref={track}>
      <section className="tourStage" ref={stage} data-expanded={expanded}
        aria-label="Interactive career journey" tabIndex={0}
        onKeyDown={e=>{
          if (portrait.current.open || e.target.matches("input")) return;
          if (e.key==="ArrowRight" || e.key==="ArrowLeft"){
            e.preventDefault();
            visit(beat+(e.key==="ArrowRight"?1:-1));
          }
        }}>
        <div className="tourView"
          onPointerDown={e=>{
            if (e.button!==0) return;
            drag.current=e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={e=>{
            if (drag.current===null) return;
            const fraction = (e.clientX-drag.current)/(e.currentTarget.clientWidth*.36);
            engine.current?.seek(Math.max(0,Math.min(last,active+Math.max(-1,Math.min(1,fraction)))),false);
          }}
          onPointerCancel={()=>{drag.current=null;engine.current?.seek(active,reply)}}
          onPointerUp={e=>{
            if(drag.current===null) return;
            const dx=e.clientX-drag.current;
            drag.current=null;
            engine.current?.seek(active,reply);
            if(Math.abs(dx)>28) visit(Math.max(0,Math.min(last,active+Math.sign(dx)))*2);
          }}>
          <canvas ref={screen} aria-label="A travelling robot and a local guide in a 3D studio"/>
          {mode!=="ready" && <div className="tourFallback">
            <img src="/portrait-320.webp" width="320" height="320" alt="Muhammad Bin Naveed"/>
            {mode==="loading"?"Opening the studio…":chapter.label}
          </div>}
        </div>
        <div className="tourTools">
          <button onClick={openPortrait}><Aperture/> Portrait</button>
          <button onClick={()=>{restore.current=true;toggleScreen()}} aria-label={expanded?"Exit fullscreen":"Enter fullscreen"}>
            {expanded?<Minimize/>:<Maximize/>}<span>{expanded?"Exit":"Fullscreen"}</span>
          </button>
        </div>
        <div className="tourDock">
          <div className="speech" aria-live="polite" data-reply={reply}>
            <div className="speaker"><Bot size={19}/> {reply?guests[active]:"Orbit"} <span>·</span> {chapter.date}</div>
            <div className="speechCopy" key={beat} tabIndex={0} data-lenis-prevent="">
              {active===0?<h1>{chapter.title}</h1>:<h2>{chapter.title}</h2>}
              <p>{conversation[active][Number(reply)]}</p>
              {reply && chapter.marks && <p>Semester results (out of 4) · {chapter.marks.join(" / ")}</p>}
              {reply && example && <a href={example.url} target="_blank" rel="noreferrer">Visit {example.name} ↗</a>}
              {active===last && <a href="https://wa.me/923215081609">Hire me on WhatsApp ↗</a>}
            </div>
          </div>
          <div className="tourControls">
            <button className="tourPlay" onClick={()=>{
              if (!playing && beat===finalBeat) visit(0,true);
              setPlaying(!playing);
            }}>{playing?<Pause/>:<Play/>}{playing?"Pause":beat===finalBeat?"Replay":"Play"}</button>
            <button aria-label="Previous message" disabled={!beat} onClick={()=>visit(beat-1)}><ArrowLeft/></button>
            <div className="tourProgress">
              <strong>{number(active)} / {number(last)} · {chapter.label}</strong>
              <input type="range" aria-label="Journey milestone" min="0" max={last} value={active}
                aria-valuetext={chapter.label} onChange={e=>visit(Number(e.target.value)*2)}/>
            </div>
            <button aria-label="Next message" disabled={beat===finalBeat} onClick={()=>visit(beat+1)}><ArrowRight/></button>
          </div>
        </div>
        <dialog ref={portrait} data-lenis-prevent="" className="portraitRoom" aria-label="Interactive portrait">
          <button className="closePortrait" onClick={()=>portrait.current.close()} aria-label="Close portrait"><X/></button>
          <ParticlePortrait/>
          <p>Play the 15,000-particle portrait or try your own photo. It stays on your device.</p>
        </dialog>
      </section>
    </div>
    <section className="tourNotes">
      <details>
        <summary>Read my full journey</summary>
        {chapters.map(c=><article key={c.label}>
          <small>{c.date}</small><h2>{c.title}</h2><p>{c.text}</p><p>{c.detail}</p>
          {c.marks && <p>Semester results out of 4.00 · {c.marks.join(" / ")}</p>}
          {c.project && <a href={work.find(w=>w.name===c.project).url}>View {c.project} ↗</a>}
        </article>)}
      </details>
      <p>Based in Lahore and available for freelance projects in Pakistan, the UK and worldwide.</p>
      <div>
        <Link to="/Project">View {work.length} projects</Link>
        <Link to="/Contact">Contact me</Link>
        <a href="https://www.linkedin.com/in/muhammad-bin-naveed-236409252">LinkedIn</a>
        <a href="https://www.facebook.com/share/1B8xo1mvwx">Facebook</a>
        <a href="https://www.instagram.com/musilmuham?igsh=MTR3OXQzZmxwY2Mxdw==">Instagram</a>
      </div>
    </section>
  </>;
}

export default function About() {
  return <div className="aboutWorld"><SEO page="about"/><Journey/></div>;
}

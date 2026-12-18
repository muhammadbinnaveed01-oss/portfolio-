import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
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

function Journey() {
  const road = useRef(null);
  const screen = useRef(null);
  const drag = useRef(null);
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState("loading");

  function visit(index, dragging = false) {
    const track = road.current;
    const value = Math.min(last, Math.max(0, index));
    const i = Math.floor(value);
    const el = track.children[i];
    const next = track.children[i+1] || el;
    const y = el.getBoundingClientRect().top + window.scrollY - track.offsetTop
      + (value-i) * (next.offsetTop-el.offsetTop);
    const instant = dragging || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.__lenis) window.__lenis.scrollTo(y, {immediate: instant});
    else window.scrollTo({top: y, behavior: instant ? "instant" : "smooth"});
  }

  useEffect(() => {
    const track = road.current;
    const canvas = screen.current;
    let scene, disposed = false, frame, progress = 0;
    let offsets = Array.from(track.children, el => el.offsetTop - track.offsetTop);
    function update() {
      frame = null;
      const y = track.offsetTop - track.getBoundingClientRect().top;
      let i = 0;
      while (i < last && offsets[i + 1] <= y) i++;
      progress = i === last ? i : i + Math.max(0, (y - offsets[i]) / (offsets[i + 1] - offsets[i]));
      setActive(Math.round(progress));
      scene?.seek(progress);
    }
    function schedule() { frame ??= requestAnimationFrame(update); }
    const resize = new ResizeObserver(() => {
      offsets = Array.from(track.children, el => el.offsetTop - track.offsetTop);
      update();
    });
    resize.observe(track);
    window.addEventListener("scroll", schedule, {passive:true});
    import("../Component/journeyScene").then(({mountRoom}) => {
      if (disposed) return;
      scene = mountRoom(canvas, chapters.map(c => c.label));
      scene.seek(progress);
      setMode("ready");
    }).catch(() => { if (!disposed) setMode("fallback"); });
    return () => {
      disposed = true;
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      resize.disconnect();
      scene?.dispose();
    };
  }, []);

  return <div className="biography">
    <div className="roomPanel">
      <div className="roomView"
        onPointerDown={e=>{
          if (e.button !== 0) return;
          drag.current = {start:e.clientX, index:active};
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={e=>{
          if (!drag.current) return;
          const {start,index} = drag.current;
          const dx = e.clientX-start;
          const fraction = Math.min(1, Math.abs(dx)/(e.currentTarget.clientWidth*.42));
          if (Math.abs(dx)>8) visit(index + Math.sign(dx)*fraction,true);
        }}
        onPointerCancel={()=>{drag.current=null}}
        onPointerUp={e=>{
          if (drag.current === null) return;
          const {start,index} = drag.current;
          const dx = e.clientX - start;
          drag.current = null;
          if (Math.abs(dx)>8) visit(index + (Math.abs(dx)>28?Math.sign(dx):0), true);
        }}>
        <canvas ref={screen} aria-label="3D studio with a robot travelling through my career milestones" />
        {mode !== "ready" && <div className="roomStill">
          <img src="/portrait-320.webp" width="320" height="320" alt="Muhammad Bin Naveed" />
          <span>{mode==="loading"?"Opening the studio…":chapters[active].label}</span>
        </div>}
      </div>
      <div className="roomControls">
        <button aria-label="Previous milestone" disabled={!active} onClick={()=>visit(active-1)}><ArrowLeft/></button>
        <div>
          <strong aria-live="polite">{number(active)} / {number(last)} · {chapters[active].label}</strong>
          <input type="range" aria-label="Journey milestone" aria-valuetext={chapters[active].label} min="0" max={last} value={active} onChange={e=>visit(Number(e.target.value),true)}/>
        </div>
        <button aria-label="Next milestone" disabled={active===last} onClick={()=>visit(active+1)}><ArrowRight/></button>
      </div>
      <p className="roomHint">{mode==="fallback"?"Use the arrows to explore my journey":"Scroll to travel · Drag the robot left or right"}</p>
    </div>
    <div ref={road} className="lifeStory">
      {chapters.map(({date,title,text,detail,marks,project},i)=>{
        const example = work.find(w=>w.name===project);
        return <section key={title} data-active={active===i}>
          <div className="lifeDate">{number(i)} / {date}</div>
          {i===0?<h1>Muhammad <br/><span>Bin Naveed</span></h1>:<h2>{title}</h2>}
          <p>{text}</p><p>{detail}</p>
          {marks && <><p>Semester results out of 4.00</p><ol>{marks.map((mark,j)=>
            <li key={mark}>Sem {j+1}<strong>{mark}</strong></li>)}</ol></>}
          {example && <a className="lifeExample" href={example.url} target="_blank" rel="noreferrer">
            <img src={example.preview} loading="lazy" alt={example.name+" website"} width="112" height="70"/>
            <span>View {example.name}</span><ArrowUpRight/>
          </a>}
          {(i===0||i===last) && <div className="lifeActions">
            <Link to="/Project">View {work.length} projects <ArrowUpRight/></Link>
            <a href="https://wa.me/923215081609">Hire me on WhatsApp</a>
          </div>}
        </section>
      })}
    </div>
  </div>;
}

export default function About() {
  return <div className="aboutWorld">
    <SEO page="about"/>
    <Journey/>
    <section className="lifeLab">
      <div><div className="lifeDate">Interactive portrait</div>
        <h2>From pixels to a portrait</h2>
        <p>I enjoy building small experiments with code. This one samples a photo and sends 15,000 particles up from the bottom of the frame to recreate it. Play it again or try a photo of your own. The image stays on your device.</p>
        <p>I’m based in Lahore and available for freelance work in Pakistan, the UK and worldwide.</p>
        <div className="lifeActions">
          <Link to="/Contact">Contact me <ArrowUpRight/></Link>
          <a href="https://www.linkedin.com/in/muhammad-bin-naveed-236409252">LinkedIn</a>
          <a href="https://www.facebook.com/share/1B8xo1mvwx">Facebook</a>
          <a href="https://www.instagram.com/musilmuham?igsh=MTR3OXQzZmxwY2Mxdw==">Instagram</a>
        </div>
      </div>
      <ParticlePortrait/>
    </section>
  </div>;
}

import { useEffect, useRef, useState } from "react";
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

const guests = ["Nova","Pip","Byte","Ink","Pixel","Echo","Pulse","Scout"];
const conversation = [
  ["I’m Orbit. Scroll to walk with me through Muhammad’s journey from student to full-stack developer in Lahore.",
   "That’s Muhammad on the monitor. At the end of the road, you can turn your own photo into a particle animation."],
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
  const screen = useRef(null);
  const speech = useRef(null);
  const [beat, setBeat] = useState(0);
  const [mode, setMode] = useState("loading");
  const active = Math.floor(beat / 2);
  const reply = beat % 2 === 1;
  const chapter = chapters[active];

  useEffect(() => {
    const root = track.current;
    const canvas = screen.current;
    let disposed = false, scene, frame;
    const end = last + .55;
    function sync() {
      frame = null;
      const distance = Math.max(1, root.offsetHeight - canvas.clientHeight);
      const progress = Math.min(end, Math.max(0, -root.getBoundingClientRect().top / distance * end));
      if (scene) scene.seek(progress);
      else setBeat(Math.floor(progress) * 2 + Number(progress % 1 >= .25));
    }
    function schedule() { frame ??= requestAnimationFrame(sync); }
    window.addEventListener("scroll", schedule, {passive:true});
    window.addEventListener("resize", schedule);
    sync();
    import("../Component/journeyScene").then(({mountRoom}) => {
      if (disposed) return;
      scene = mountRoom(canvas, chapters.map(c => c.label), speech.current, setBeat);
      sync();
      setMode("ready");
    }).catch(() => { if (!disposed) setMode("fallback"); });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      scene?.dispose();
    };
  }, []);

  return <>
    <div className="tourTrack" ref={track}>
      <section className="tourStage" aria-label="Interactive career journey">
        <h1 className="sr-only">About Muhammad Bin Naveed</h1>
        <canvas ref={screen} aria-label="Orbit walks between eight career milestones in a 3D studio"/>
        {mode!=="ready" && <div className="tourFallback">
          <img src="/portrait-320.webp" width="320" height="320" alt="Muhammad Bin Naveed"/>
          {mode==="loading"?"Opening the studio…":chapter.label}
        </div>}
        <div ref={speech} className="speech" aria-live="polite" data-reply={reply}>
          <div className="speaker">{reply?guests[active]:"Orbit"} · {chapter.date}</div>
          <h2>{chapter.title}</h2>
          <p>{conversation[active][Number(reply)]}</p>
        </div>
      </section>
    </div>
    <section className="portraitEnd" aria-labelledby="portraitHeading">
      <h2 id="portraitHeading">Your turn in the studio</h2>
      <p>Upload a photo and press Play to watch 15,000 particles assemble it. Your photo stays on this device.</p>
      <ParticlePortrait/>
    </section>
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

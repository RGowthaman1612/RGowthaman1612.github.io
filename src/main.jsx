import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const sections = [
  ["01", "About", "about"], ["02", "Impact", "impact"], ["03", "Experience", "experience"],
  ["04", "AI", "ai"], ["05", "Stack", "stack"], ["06", "Work", "work"],
  ["07", "Console", "console"], ["08", "Journey", "journey"], ["09", "Contact", "contact"]
];

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("visible", entry.isIntersecting);
      });
    }, { threshold: 0, rootMargin: "0px 0px -40px 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(([, , id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  const go = id => { setOpen(false); document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); };
  return <header className="header">
    <a className="brand" href="#top" aria-label="Gowthaman home"><span className="brand-mark">G</span><span>GOWTHAMAN R</span></a>
    <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? "×" : "☰"}</button>
    <nav className={open ? "nav open" : "nav"}>
      {sections.map(([n,label,id]) => <button key={id} className={active===id?"nav-link active":"nav-link"} onClick={() => go(id)}><i>{n}.</i> {label}</button>)}
    </nav>
    <button className="header-cta" onClick={() => go("contact")}>Contact <span>↗</span></button>
  </header>;
}

function Eyebrow({children}) { return <div className="eyebrow">{children}</div>; }
function SectionTitle({number,kicker,title,subtitle}) {
  const [count,setCount] = useState("00");
  useEffect(() => {
    const node = document.getElementById(`section-title-${number}`);
    if (!node) return;
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting) {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setCount(number);
          return;
        }
        let value=0; const target=Number(number);
        setCount("00");
        timer=window.setInterval(()=>{value=Math.min(target,value+1);setCount(String(value).padStart(2,"0"));if(value>=target)window.clearInterval(timer);},55);
      } else {
        setCount("00");
      }
    },{threshold:0});
    observer.observe(node); return ()=>{observer.disconnect();window.clearInterval(timer);};
  },[number]);
  return <div id={`section-title-${number}`} className="section-heading reveal"><div className="eyebrow"><span className="counter-number">{count}</span> — {kicker}</div><h2 className="title-reveal">{title}</h2>{subtitle&&<p className="copy-reveal">{subtitle}</p>}</div>;
}
function MetricNumber({value, suffix}) {
  const ref = React.useRef(null);
  const [count, setCount] = useState(0);
  const target = Number(value.replaceAll(",", ""));
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(target);
      return;
    }
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (frame) cancelAnimationFrame(frame);
      if (!entry.isIntersecting) {
        setCount(0);
        return;
      }
      setCount(0);
      const start = performance.now();
      const tick = now => {
        const progress = Math.min((now - start) / 1200, 1);
        setCount(Math.round(target * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, {threshold: 0, rootMargin: "0px 0px -40px 0px"});
    observer.observe(node);
    return () => { observer.disconnect(); if (frame) cancelAnimationFrame(frame); };
  }, [target]);
  return <div ref={ref} className="metric-number" aria-label={`${value}${suffix}`}>
    <span className="metric-count" aria-hidden="true">{count.toLocaleString("en-US")}</span><span aria-hidden="true">{suffix}</span>
  </div>;
}
function AIFlow() {
  const [mode,setMode]=useState("agent");
  const steps=mode==="rag"?["User Query","Embedding Search","Relevant Sources","LLM","Grounded Response"]:["User Query","AI Agent","Tool Calling / MCP","Application","Data / APIs"];
  return <div className="ai-flow-wrap reveal"><div className="flow-tabs">
    <button className={`flow-tab ${mode==="agent"?"selected":""}`} onClick={()=>setMode("agent")}>01 — AGENT TOOL-CALLING FLOW</button>
    <button className={`flow-tab ${mode==="rag"?"selected":""}`} onClick={()=>setMode("rag")}>02 — RETRIEVAL-AUGMENTED GENERATION FLOW</button>
  </div><div className={`flow-card ${mode==="rag"?"rag-flow":"agent-flow"}`}>
    {steps.map((step,i)=><React.Fragment key={`${mode}-${step}`}><div className={`flow-node node-${i} ${i===0?"query-node":""} ${i===4?"final-node":""}`}><small>0{i+1}</small>{step}</div>{i<4&&<span className="flow-connector" style={{"--edge-index":i}} aria-hidden="true"></span>}</React.Fragment>)}
  </div></div>;
}
function IntroLoader() {
  const [progress,setProgress]=useState(0); const [leaving,setLeaving]=useState(false);
  useEffect(()=>{const start=performance.now();let raf;const tick=now=>{const n=Math.min(100,Math.round((now-start)/19));setProgress(n);if(n<100)raf=requestAnimationFrame(tick);else window.setTimeout(()=>setLeaving(true),180);};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);},[]);
  return <div className={`intro-loader ${leaving?"loader-out":""}`} aria-label="Loading portfolio"><div className="loader-center"><span className="loader-mark">G</span><small>GOWTHAMAN R — PORTFOLIO</small><strong>{progress}%</strong><div className="loader-track"><i style={{width:`${progress}%`}}/></div></div><span className="loader-caption">INITIALIZING INTERFACE</span></div>;
}
function App() {
  useReveal();
  const [copyStatus, setCopyStatus] = useState("idle");
  const copyTimer = React.useRef(null);
  useEffect(() => () => window.clearTimeout(copyTimer.current), []);
  const [consoleInput,setConsoleInput] = useState("");
  const [consoleLines,setConsoleLines] = useState(["Responsive node — portfolio console v2.0","Type 'help' or click a command to explore."]);
  const commands = {
    help: "Available: about · skills · work · experience · contact · clear",
    about: "Gowthaman R — Full-Stack & AI Engineer based in Coimbatore, India.",
    skills: "Java · Spring Boot · React · MongoDB · Kafka · RabbitMQ · Python · RAG · MCP · Google ADK",
    work: "Selected work: E-Ration Shop, Ezhuthethri Tamil OCR & Translation, X-Ray Grid Removal.",
    experience: "Associate Software Engineer at Responsive — Jul 2025 to present. Previously Engineering Intern.",
    contact: "Email: rgowthaman1612@gmail.com | LinkedIn: linkedin.com/in/gowthaman-r-61178a228",
  };
  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") { setConsoleLines([]); setConsoleInput(""); return; }
    const output = commands[cmd] || `Command not found: ${cmd}. Type 'help' to see available commands.`;
    setConsoleLines(lines => [...lines, `$ ${cmd}`, output]);
    setConsoleInput("");
  };
  const copyEmail = async () => {
    window.clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText("rgowthaman1612@gmail.com");
      setCopyStatus("copied");
      setConsoleLines(lines => [...lines,"Email address copied to clipboard."]);
    } catch {
      setCopyStatus("error");
    }
    copyTimer.current = window.setTimeout(() => setCopyStatus("idle"), 5000);
  };
  return <>
    <div className="grid-noise" aria-hidden="true"></div>
    <Header />
    <main id="top">
      <section className="hero section-shell">
        <div className="hero-content">
          <Eyebrow>11.0168° N, 76.9558° E // COIMBATORE, TAMIL NADU, INDIA</Eyebrow>
          <h1 className="hero-name">GOWTHAMAN<span>R</span><small>— PORTFOLIO</small></h1>
          <div className="hero-role">Full-Stack <b>&</b> AI Engineer <span className="availability">● AVAILABLE TO BUILD</span></div>
          <p className="hero-copy">Building scalable backend systems, intuitive interfaces, and AI-powered enterprise workflows.</p>
          <div className="hero-actions">
            <button className="button primary" onClick={() => document.getElementById("work").scrollIntoView({behavior:"smooth"})}>View my work <span>↓</span></button>
            <a className="button ghost" href="https://github.com/RGowthaman1612" target="_blank" rel="noreferrer">⌘ GitHub</a>
            <a className="button ghost" href="https://www.linkedin.com/in/gowthaman-r-61178a228" target="_blank" rel="noreferrer">in LinkedIn</a>
            <a className="text-link" href="mailto:rgowthaman1612@gmail.com">Contact me ↗</a>
          </div>
        </div>
        <div className="radar" aria-hidden="true"><div className="radar-sweep"></div><div className="radar-dot"></div></div>
        <div className="hero-footer"><span>COMPANY — RESPONSIVE</span><span>BASE — COIMBATORE, IN</span><button onClick={() => document.getElementById("about").scrollIntoView({behavior:"smooth"})}>SCROLL TO EXPLORE ↓</button></div>
      </section>

      <section id="about" className="section-shell section">
        <SectionTitle number="01" kicker="PROFILE" title="About" />
        <p className="about-lead reveal">I'm a software engineer at <strong>Responsive</strong>, where I build backend systems and full-stack features for enterprise SaaS products. Across two years of combined internship and full-time experience, my work has grown from core <strong>Java and Spring Boot</strong> APIs into the infrastructure behind AI-powered features — <em>retrieval-augmented generation, MCP servers,</em> and tool-calling agents built with <strong>Google ADK.</strong></p>
        <div className="capability-grid">
          {[
            ["A—01","▤","Backend engineering","Java and Spring Boot APIs across enterprise SaaS modules.","wide"],
            ["A—02","▱","Full-stack development","React interfaces built and redesigned around real client feedback.",""],
            ["A—03","▥","Enterprise SaaS","Production features shipped inside large, integration-heavy modules.",""],
            ["A—04","♧","AI / LLM engineering","RAG pipelines, MCP servers, and tool-calling AI agents.",""],
            ["A—05","⌘","Distributed & async systems","Kafka and RabbitMQ messaging for batch-processing and activity-tracking flows.",""]
          ].map(([n,icon,t,d,wide])=><article className={`capability-card reveal ${wide}`} key={n}><div className="capability-top"><span className="line-icon">{icon}</span><span className="card-index">{n}</span></div><div><h3>{t}</h3><p>{d}</p></div></article>)}
        </div>
      </section>

      <section id="impact" className="section-shell section">
        <SectionTitle number="02" kicker="BY THE NUMBERS" title="Engineering impact" subtitle="A few numbers from day-to-day work at Responsive." />
        <div className="metrics-grid">
          {[
            ["73","%","FASTER STARTUP","Framework startup / load time improvement","30s → 8s"],
            ["80","%","REDUCTION","MongoDB backup / restore runtime improvement","25 HRS → 5 HRS"],
            ["100","+","REST APIS","Engineered using Java and Spring Boot","JAVA · SPRING BOOT"],
            ["1,000","+","","Pull request reviews and discussions","CODE QUALITY"]
          ].map(([v,s,l,d,tag])=><article className="metric-card reveal" key={v}><MetricNumber value={v} suffix={s} /><div className="metric-label">{l || "PULL REQUEST REVIEWS"}</div><p>{d}</p><span className="pill">{tag}</span></article>)}
        </div>
        <div className="sub-label">AI-POWERED PRODUCT CAPABILITIES</div>
        <div className="chips">{["MCP server integration","RAG","AI agent tool calling","Voice-based AI conversation","Natural-language UI navigation"].map(x=><span className="chip" key={x}>• &nbsp;{x}</span>)}</div>
      </section>

      <section id="experience" className="section-shell section">
        <SectionTitle number="03" kicker="CAREER" title="Experience" />
        <div className="experience-list">
          <article className="experience-card reveal">
            <div className="experience-top"><div><h3>Associate Software Engineer</h3><span className="green-text">RESPONSIVE</span><div className="date mobile-date">JUL 2025 — PRESENT</div></div><span className="date desktop-date">JUL 2025 — PRESENT</span></div>
            <div className="chips compact">{["Java","Spring Boot","React","MongoDB","JWT","Docker","JUnit","RAG","MCP","Google ADK","AWS OpenSearch","Jira Webhooks"].map(x=><span className="chip" key={x}>{x}</span>)}</div>
            <div className="bullet-grid"><p>+ &nbsp;Engineered 100+ REST APIs using Java and Spring Boot across enterprise SaaS products.</p><p>+ &nbsp;Built MCP-based and AI agent tool-calling integrations using Google ADK.</p><p>+ &nbsp;Contributed to backend services, full-stack features, and product integrations.</p><p>+ &nbsp;Worked with retrieval and search capabilities for AI-powered workflows.</p></div>
          </article>
          <article className="experience-card reveal">
            <div className="experience-top"><div><h3>Engineering Intern</h3><span className="green-text">RESPONSIVE</span><div className="date mobile-date">JUL 2024 — JUL 2025</div></div><span className="date desktop-date">JUL 2024 — JUL 2025</span></div>
            <div className="chips compact">{["Java","Spring Boot","React","Kafka","RabbitMQ"].map(x=><span className="chip" key={x}>{x}</span>)}</div>
            <div className="bullet-grid"><p>+ &nbsp;Built Java/Spring Boot APIs and React features following enterprise coding practices.</p><p>+ &nbsp;Applied Kafka and RabbitMQ messaging concepts to batch-processing and activity-tracking flows.</p><p>+ &nbsp;Participated in code reviews and backend/UI integrations.</p><p>+ &nbsp;Contributed to maintainable and reusable features across application modules.</p></div>
          </article>
        </div>
      </section>

      <section id="ai" className="section-shell section">
        <SectionTitle number="04" kicker="SPECIALTY" title="AI Engineering" subtitle="Alongside backend and full-stack work, I build the AI layer of enterprise features — from retrieval pipelines that ground LLM output in real data, to agents that call tools through MCP servers built with Google ADK." />
        <div className="ai-tags reveal">{["Retrieval-Augmented Generation","MCP Server Integration","AI Agent Tool Calling","Google ADK","AWS OpenSearch","Voice-based AI","Natural-language UI"].map(x=><span className="chip" key={x}>{x}</span>)}</div>
        <AIFlow />
        <p className="fine-print">Conceptual illustration of the engineering pattern — not a diagram of a specific production system.</p>
      </section>

      <section id="stack" className="section-shell section">
        <SectionTitle number="05" kicker="TOOLBOX" title="Tech stack" />
        <div className="stack-grid">
          {[
            ["LANGUAGES",["Java","Python","JavaScript"]],
            ["BACKEND",["Spring Boot","REST APIs","MongoDB","JWT","Kafka","RabbitMQ"]],
            ["AI / LLM",["RAG","MCP","Google ADK","AWS OpenSearch","LLM Tool Calling"]],
            ["FRONTEND",["React","HTML","CSS","Responsive UI"]],
            ["DEVOPS & TOOLS",["Docker","Git","GitHub","JUnit","Jenkins","Jira"]],
            ["ENGINEERING",["Event-Driven Architecture","Asynchronous Communication","System Design","Pull Request Reviews"]]
          ].map(([title,items])=><article className="stack-card reveal" key={title}><div className="stack-title">{title}<span>×{items.length}</span></div><div className="chips">{items.map(x=><span className="chip" key={x}>{x}</span>)}</div></article>)}
        </div>
      </section>

      <section id="work" className="section-shell section">
        <SectionTitle number="06" kicker="SELECTED WORK" title="Projects" subtitle="Independent builds and owned workstreams — full products and ML pipelines, designed and shipped end-to-end." />
        <div className="projects">
          {[
            ["01","E-Ration Shop","React · Java · MongoDB","Built a full-stack ration booking platform end-to-end, covering product browsing, booking, and purchase workflows.","Owned and built the entire product solo, front to back."],
            ["02","Ezhuthethri — Tamil OCR & Translation","Python · Flask · ML Integration","Owned the UI and backend for a Flask application integrating Tamil OCR to digitize image text and enable translation.","Owned the UI and backend for the OCR + translation pipeline."],
            ["03","X-Ray Grid Removal","Python · Flask · ML Integration","Owned the UI and backend for a Flask application integrating an ML workflow to remove grid noise from X-ray images.","Owned the UI and backend for the ML-driven image-cleanup workflow."]
          ].map(([n,title,tags,desc,note])=><article className="project-row reveal" key={n}><span className="project-number">{n}</span><div className="project-main"><h3>{title}</h3><p>{desc}</p><small>{note}</small></div><div className="project-tags">{tags.split(" · ").map(t=><span className="chip" key={t}>{t}</span>)}</div><a className="project-arrow" href="https://github.com/RGowthaman1612" target="_blank" rel="noreferrer" aria-label={`View ${title} on GitHub`}>↗</a></article>)}
        </div>
      </section>

      <section id="console" className="section-shell section">
        <SectionTitle number="07" kicker="TRY IT" title="Engineering console" subtitle="A quick way to explore this page without scrolling. Click a command, or type your own." />
        <div className="terminal reveal">
          <div className="terminal-bar"><span className="traffic"><i></i><i></i><i></i></span><span>gowthaman@portfolio — console</span></div>
          <div className="terminal-body" aria-live="polite">
            {consoleLines.map((line,i)=><div className={line.startsWith("$")?"command-line":""} key={i}>{line}</div>)}
            <form className="terminal-input" onSubmit={e=>{e.preventDefault();runCommand(consoleInput);}}><span>$</span><input value={consoleInput} onChange={e=>setConsoleInput(e.target.value)} aria-label="Console command" autoComplete="off" /><button aria-label="Run command">↵</button></form>
          </div>
        </div>
        <div className="command-pills">{["help","about","skills","work","experience","contact","clear"].map(c=><button className="chip" key={c} onClick={()=>runCommand(c)}>{c}</button>)}</div>
      </section>

      <section id="journey" className="section-shell section journey-section">
        <SectionTitle number="08" kicker="TIMELINE" title="Engineering journey" />
        <div className="timeline">
          <article className="timeline-item reveal"><span className="timeline-dot"></span><Eyebrow>2021 — 2025</Eyebrow><h3>B.E. Computer Science & Engineering</h3><p>Bannari Amman Institute of Technology, Erode · CGPA 8.5 / 10</p></article>
          <article className="timeline-item reveal"><span className="timeline-dot"></span><Eyebrow>JUL 2024 — JUL 2025</Eyebrow><h3>Engineering Intern</h3><p>Responsive</p></article>
          <article className="timeline-item reveal"><span className="timeline-dot"></span><Eyebrow>JUL 2025 — PRESENT</Eyebrow><h3>Associate Software Engineer</h3><p>Responsive</p></article>
        </div>
      </section>

      <section id="contact" className="section-shell contact-section">
        <Eyebrow>09 — OPEN CHANNEL</Eyebrow>
        <h2>LET'S BUILD<br/><em>SOMETHING.</em></h2>
        <p>Interested in building scalable software, AI-powered workflows, or modern full-stack applications?</p>
        <div className="email-row"><a href="mailto:rgowthaman1612@gmail.com">rgowthaman1612@gmail.com</a><button className="button ghost" onClick={copyEmail} aria-live="polite">{copyStatus === "copied" ? "✓ Copied" : copyStatus === "error" ? "Copy failed" : "▢ Copy"}</button></div>
        <div className="contact-grid">
          <a className="contact-card" href="https://www.linkedin.com/in/gowthaman-r-61178a228" target="_blank" rel="noreferrer"><span>in</span><b>LinkedIn</b><small>linkedin.com/in/gowthaman-r-61178a228</small><i>↗</i></a>
          <a className="contact-card" href="https://github.com/RGowthaman1612" target="_blank" rel="noreferrer"><span>⌘</span><b>GitHub</b><small>github.com/RGowthaman1612</small><i>↗</i></a>
          <a className="contact-card" href="mailto:rgowthaman1612@gmail.com"><span>✉</span><b>Email</b><small>rgowthaman1612@gmail.com</small><i>↗</i></a>
        </div>
        <footer><span>© {new Date().getFullYear()} GOWTHAMAN R</span><span>DESIGNED & BUILT WITH INTENTION</span><a href="#top">BACK TO TOP ↑</a></footer>
      </section>
    </main>
  </>;
}
createRoot(document.getElementById("root")).render(<App />);

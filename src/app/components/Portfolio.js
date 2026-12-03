import Image from "next/image";
import Link from "next/link";
import ProjectPreview from "./ProjectPreview";

const capabilities = [
  ["01 / AI & integrations", "LLM APIs, AI-assisted development, tool calling and MCP exploration", ["OpenAI", "Claude", "OpenRouter", "MCP"]],
  ["02 / Workflow automation", "Connecting services, orchestrating processes and managing operational state.", ["n8n", "Python", "Webhooks", "SMTP / IMAP"]],
  ["03 / Full-stack engineering", "Accessible interfaces, service APIs, data persistence and business applications.", ["React", "Next.js", "TypeScript", "Node.js", "PHP", "MySQL", "Supabase"]],
  ["04 / Delivery & reliability", "Automated testing, deployment previews and maintainable content platforms.", ["Playwright", "GitHub Actions", "Docker", "Netlify", "Gatsby", "Contentful"]]
];
const systems = [
  {title:"Email orchestration service",status:"Implemented",description:"A personalized email workflow with spreadsheet-driven records, inline media, delivery status tracking and a Python service that appends sent messages to the mailbox.",flow:["Google Sheets","n8n","Python service","SMTP + IMAP"],stack:["n8n","Python","Google Sheets"]},
  {title:"AI finance assistant",status:"Project concept",description:"A proposed personal assistant for capturing receipts, organizing transactions and delivering financial summaries through chat. The design separates extraction, validation and storage.",flow:["Telegram / receipt","OCR + LLM","Validation","SQLite / reports"],stack:["FastAPI","SQLite","Telegram","LLM APIs"]},
  {title:"AI-assisted code review",status:"Exploration",description:"Exploring an agent-assisted pull request workflow that gathers repository context, identifies potential issues and leaves review decisions with a human engineer.",flow:["Pull request","Repository context","AI review","Human approval"],stack:["GitHub","Claude","MCP"]}
];
const projects = [
  {"title":"Leadfeeder","description":"B2B lead generation and website visitor intelligence platform. Contributed to the public-facing website through Gatsby and Contentful development, frontend improvements, deployment previews and quality checks.","url":"https://leadfeeder.com/","screenshotUrl":"https://www.leadfeeder.com/","stack":["Gatsby","React","Contentful","Netlify","Playwright"]},
  {"title":"Trackbit App","description":"My habit-tracking SaaS project, designed to help people track their habits and build better routines over time.","url":"https://trackbitapp.com/","screenshotUrl":"https://trackbitapp.com/","stack":["Habit tracking","SaaS","Web application"]},
  {"title":"Flexisource IT","description":"Corporate website for an Australian-focused IT outsourcing and software development company. My broader work with Flexisource IT includes full-stack development, client websites and cross-functional software delivery.","url":"https://flexisourceit.com.au/","screenshotUrl":"https://flexisourceit.com.au/","stack":["Corporate website","Web development","IT services"]},
  {title:"Interactive Property Plans",description:"Interactive property maps, listings and downloadable brochures for Australian real estate products.",image:"interactive-real-estate-project.png",url:"https://thereserve.insiteplans.com.au/for-sale/house-and-land",stack:["React","PHP","Leaflet","GCP"]},
  {title:"Sinag Tala POS",description:"Web-based point of sale for sales, inventory and customer management.",image:"Sinag-Tala-POS.png",url:"https://stellar-souffle-7498dc.netlify.app/login",stack:["React","TypeScript","Tailwind"]},
  {title:"Earthmeter.io",description:"Responsive landing page built with a typed frontend stack.",image:"earthmeter-revised-project.png",url:"https://earthmeter.io/",stack:["React","Node.js","TypeScript"]}
];
const experience = [
  ["Dealfront / Leadfeeder","Web engineering","Gatsby and Contentful website development, deployment previews, quality checks and frontend maintenance."],
  ["Flexisource IT / InsiteLogic","React & PHP Developer · from 2021","Interactive property applications, mapping integrations and frontend/backend support in collaboration with Australian teams."],
  ["Flexisource IT","Full-stack Developer · from 2020","Client websites, internal applications, software design discussions and cross-functional delivery."],
  ["Bayview Technologies","Software Engineer · 2019–2020","International client websites, stakeholder requirements, QA and DevOps collaboration, and sprint ceremonies."],
  ["Alpax Software Solutions","Application Developer · 2017–2019","Payroll applications, client deployment and training, and mentoring junior developers."]
];
function Tags({items}) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}
function Heading({number,title,description}) {
  return <header className="section-heading"><p className="eyebrow">{number}</p><div><h2>{title}</h2>{description && <p>{description}</p>}</div></header>;
}
export function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-index"><span>Independent portfolio / Philippines</span><span>Software &amp; AI systems</span></div>
    <h1 id="hero-title"><span>Christian</span><span>Historillo<span className="name-period">.</span></span></h1>
    <div className="hero-bottom">
      <figure className="hero-portrait"><Image src="/assets/ian-about.jpg" alt="Christian Historillo" width={300} height={300} priority/><figcaption>Fig. 01 — The engineer behind the work</figcaption></figure>
      <div className="hero-statement"><p className="hero-role">Building software.<br/><em>Engineering intelligent systems.</em></p><p className="intro">I&apos;m Christian Historillo, a full-stack software engineer with 8+ years of experience, now focused on AI integrations, agentic workflows and dependable automation.</p><div className="actions"><Link className="button primary" href="/projects">Explore my work <span aria-hidden="true">↗</span></Link><a className="button" href="mailto:ian.webworks@gmail.com">Get in touch <span aria-hidden="true">↗</span></a></div></div>
      <dl className="metrics"><div><dt>Experience</dt><dd>8+ years</dd></div><div><dt>Foundation</dt><dd>Full-stack</dd></div><div><dt>Current focus</dt><dd>AI systems</dd></div></dl>
    </div>
    <a className="scroll-cue" href="#systems"><span>↓</span> Selected work below</a>
  </section>;
}
export function Systems() {
  return <section id="systems" className="section"><Heading number="01 / SYSTEMS" title="From integrations to intelligence." description="Practical automation work and the AI systems I am exploring next."/>
    <div className="systems">{systems.map((p,i)=><article className="system-entry" key={p.title}>
      <div className="entry-index"><span>0{i+1}</span><span className="status">{p.status}</span></div>
      <div className="system-copy"><h3>{p.title}</h3><p>{p.description}</p><Tags items={p.stack}/></div>
      <details className="system-details" open={i===0}><summary>System workflow <span aria-hidden="true">+</span></summary><ol className="flow">{p.flow.map((step,j)=><li key={step}><span>{String(j+1).padStart(2,"0")}</span>{step}</li>)}</ol></details>
    </article>)}</div>
    <p className="field-note"><span>Design principle /</span> Validate inputs, observe execution, keep humans in control.</p>
  </section>;
}
export function Skills() {
  return <section id="skills" className="section"><Heading number="02 / TOOLKIT" title="Technical expertise." description="A software engineering foundation with a growing AI systems toolkit."/><div className="skills">{capabilities.map(([title,description,stack])=><article className="skill-entry" key={title}><h3>{title}</h3><p>{description}</p><Tags items={stack}/></article>)}</div></section>;
}
export function Experience() {
  return <section id="experience" className="section"><Heading number="03 / CAREER" title="Engineering experience." description="Delivering software across product teams, client engagements and business domains."/><div className="timeline">{experience.map(([company,role,description],i)=><article key={company}><span className="entry-index">{String(i+1).padStart(2,"0")}</span><div><h3>{company}</h3><p className="role">{role}</p></div><p>{description}</p></article>)}</div></section>;
}
export function Projects() {
  return <section id="projects" className="section"><Heading number="04 / ARCHIVE" title="Selected software projects." description="A foundation of real-world applications behind my transition into AI engineering."/><div className="projects">{projects.map((p,i)=><article className="project" key={p.title}>
    <a className="project-image" href={p.url} aria-label={"Visit "+p.title}><ProjectPreview project={p}/><span className="image-index" aria-hidden="true">0{i+1} / WORK</span></a>
    <div className="project-body"><p className="eyebrow">CASE / 0{i+1}</p><h3>{p.title}</h3><p>{p.description}</p><Tags items={p.stack}/><a className="project-link" href={p.url}>Visit project <span aria-hidden="true">↗</span></a></div>
  </article>)}</div></section>;
}
export function About() {
  return <section id="about" className="section about"><Heading number="05 / ABOUT" title="Software first. AI next."/><div className="about-body"><p>I started building for the web and grew into full-stack engineering, working across frontend applications, backend services, databases and international teams. Today, I am extending that foundation into AI systems engineering.</p><p>My focus is on practical systems that connect models to existing software, automate repetitive processes and make AI capabilities useful beyond a chat interface.</p><a className="project-link" href="https://github.com/ianhistorillo">Explore my GitHub <span aria-hidden="true">↗</span></a></div></section>;
}
export function Contact() {
  return <section id="contact" className="section contact"><p className="eyebrow">06 / CONNECT</p><h2>Let&apos;s build<br/><em>something useful.</em></h2><p>Open to conversations about software engineering, AI integrations and automation.</p><a className="button primary" href="mailto:ian.webworks@gmail.com">Start a conversation <span aria-hidden="true">↗</span></a></section>;
}

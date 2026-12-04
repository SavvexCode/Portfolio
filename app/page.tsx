import Link from "next/link";
import { ArrowUpRight, Github, Mail, Cpu, Network, Sparkles, Layers3, Bot, Smartphone, Building2, Code2, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/reveal";

const projects = [
 { n:"01", name:"SavLink", category:"SYSTEMS & DEVICE CONNECTIVITY", description:"A device-to-device storage platform designed to make a remote computer feel like a drive inside Windows Explorer.", stack:["C++","WinFsp","Android"], href:"/projects/savlink", icon:Network, status:"In development", featured:true },
 { n:"02", name:"Savvix", category:"AI-POWERED SOCIAL & PRODUCTIVITY APP", description:"A mobile-first platform bringing together community spaces, messaging, AI assistance and personal settings.", stack:["React","Capacitor","Supabase"], href:"/projects/savvix", icon:Smartphone, status:"Active build", featured:true },
 { n:"03", name:"SmartHomes Malawi", category:"REAL ESTATE PLATFORM", description:"A property discovery platform concept with listing workflows, authentication and a structured backend.", stack:["Next.js","TypeScript","PostgreSQL"], href:"/projects/smarthomes", icon:Building2, status:"In progress", featured:false },
 { n:"04", name:"Savvrix", category:"AI ASSISTANT PROTOTYPE", description:"An early conversational assistant prototype combining local response handling with a generative AI fallback.", stack:["Python","Flask","Gemini API"], href:"/projects/savvrix", icon:Bot, status:"Prototype", featured:false },
 { n:"05", name:"Cumpass AI", category:"CAMPUS INFORMATION CHATBOT", description:"A lightweight campus chatbot experiment built to answer common student questions about services, directions and campus life.", stack:["Python","Flask","JavaScript"], href:"/projects/cumpass-ai", icon:Sparkles, status:"Prototype", featured:false }
];

const interests = [
 { icon:Code2, label:"Software engineering", note:"Building useful applications" },
 { icon:Network, label:"Systems & networking", note:"How devices and services connect" },
 { icon:Cpu, label:"Hardware & electronics", note:"The physical side of computing" },
 { icon:Sparkles, label:"AI & intelligent systems", note:"Making software more capable" }
];

export default function Home() {
 return <div className="home-page">
  <section className="home-hero section-pad">
   <Reveal className="hero-kicker"><span className="status-pulse"/><span>BSIT STUDENT · MUBAS · MALAWI</span><span className="hero-kicker-line"/></Reveal>
   <div className="hero-main-grid">
    <Reveal className="hero-main-copy" delay={70}>
     <p className="hero-pretitle">HELLO, I'M SAVESTAR BANDA.</p>
     <h1>Curious by nature.<br/><span>Built to figure</span><br/>things out.</h1>
     <p className="hero-lead">I study Information Technology and build things that help me understand how technology works — from connected systems and software to AI-powered applications.</p>
     <div className="hero-actions">
      <Link href="/projects" className="button button-primary">Explore projects <ArrowUpRight size={16}/></Link>
      <Link href="/contact" className="button button-quiet">Get in touch <Mail size={15}/></Link>
     </div>
    </Reveal>
    <Reveal className="hero-side-panel" delay={150}>
     <div className="side-panel-top"><span className="side-panel-label">CURRENTLY EXPLORING</span><span className="side-panel-live"><i/> ACTIVE</span></div>
     <div className="side-panel-title">Where software<br/>meets <span>the real world.</span></div>
     <div className="side-panel-lines">
      <div><span>01</span><strong>Systems & connectivity</strong><Network size={17}/></div>
      <div><span>02</span><strong>AI & intelligent tools</strong><Sparkles size={17}/></div>
      <div><span>03</span><strong>Hardware integration</strong><Cpu size={17}/></div>
     </div>
     <div className="side-panel-foot"><span>LEARNING THROUGH BUILDING</span><span>SB / 2026</span></div>
    </Reveal>
   </div>
   <div className="hero-bottom-row"><div className="hero-socials"><a href="https://github.com/SavvexCode" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={12}/></a><Link href="/about">A little about me <ArrowUpRight size={12}/></Link></div><a className="scroll-hint" href="#selected-work"><span/> SCROLL TO EXPLORE <ChevronDown size={14}/></a></div>
  </section>

  <section className="home-work section-pad" id="selected-work">
   <div className="home-section-head"><div><span className="eyebrow"><i/> 01 / THE WORK</span><h2>Things I've <span>built.</span></h2><p>A selection of applications, experiments and systems I've worked on.</p></div><Link href="/projects" className="view-all">View all projects <ArrowUpRight size={15}/></Link></div>
   <div className="home-project-grid">{projects.map(p=>{const Icon=p.icon;return <Reveal key={p.n} className="home-project-card"><div className="project-card-head"><span className="project-icon"><Icon size={20}/></span><span className="project-card-number">{p.n} <i/> PROJECT</span></div><span className="project-category">{p.category}</span><h3>{p.name}</h3><p>{p.description}</p><div className="stack-tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-card-foot"><span className="project-state"><i/>{p.status}</span><Link href={p.href} className="card-link" aria-label={"View "+p.name}>View project <ArrowUpRight size={16}/></Link></div></Reveal>})}</div>
  </section>

  <section className="home-focus section-pad"><div className="focus-copy"><span className="eyebrow"><i/> 02 / THE CURIOSITY</span><h2>Interested in<br/><span>what's underneath.</span></h2><p>I enjoy looking beyond the interface — understanding the systems, logic and engineering that make technology work.</p><Link href="/skills" className="view-all">Explore my focus <ArrowUpRight size={15}/></Link></div><div className="interest-grid-cards">{interests.map((item,i)=>{const Icon=item.icon;return <div className="interest-card" key={item.label}><div className="interest-card-top"><span>0{i+1}</span><Icon size={19}/></div><strong>{item.label}</strong><small>{item.note}</small></div>})}</div></section>

  <section className="home-bottom section-pad"><div><span className="eyebrow"><i/> HAVE A PROJECT IN MIND?</span><h2>Let's build something<br/><span>worth understanding.</span></h2></div><Link href="/contact" className="button button-primary">Start a conversation <ArrowUpRight size={16}/></Link></section>
 </div>;
}

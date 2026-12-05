import Link from "next/link";
import {ArrowUpRight, Github, Mail, Linkedin, Code2, Cpu, Network, Sparkles} from "lucide-react";
import {Reveal} from "@/components/reveal";

const projects=[
 {n:"01",name:"SavLink",category:"SYSTEMS & DEVICE CONNECTIVITY",description:"A device-to-device storage project exploring how remote computer storage can appear as a normal drive inside Windows Explorer.",stack:["C++","WinFsp","Android"],href:"/projects/savlink",icon:Network},
 {n:"02",name:"Savvix",category:"AI / COMMUNITY / MOBILE",description:"A mobile-first AI and community app bringing conversations, community spaces and an AI assistant into one experience.",stack:["React","Vite","Capacitor","Supabase","Flask"],href:"/projects/savvix",live:"https://savvix-app.onrender.com",icon:Sparkles}
];
const interests=[{icon:Code2,label:"Software development"},{icon:Network,label:"Systems & networking"},{icon:Cpu,label:"Hardware & electronics"},{icon:Sparkles,label:"AI & intelligent systems"}];
export default function Home(){return <div className="home-page">
 <section className="home-intro">
  <Reveal className="profile-top"><div className="avatar-mark"><span>SB</span><i/></div><nav className="quick-nav"><Link href="/projects">Projects</Link><Link href="/about">About</Link><Link href="/skills">Focus</Link><Link href="/contact">Contact</Link></nav></Reveal>
  <Reveal delay={80} className="intro-copy"><div className="intro-heading"><h1>Hi, I&apos;m <span>Savestar.</span></h1><span className="availability"><i/> Open to learning & collaboration</span></div>
   <p>I&apos;m a <strong>BSIT student at MUBAS</strong> who loves understanding how technology works — from software and networks to electronics and intelligent systems. I build practical projects to turn curiosity into working solutions.</p>
   <p className="intro-secondary">Currently exploring C++, full-stack development, systems engineering and AI. Always learning. Always building.</p>
   <div className="intro-actions"><Link href="/projects" className="button button-primary">Explore my projects <ArrowUpRight size={16}/></Link><Link href="/contact" className="button button-quiet"><Mail size={15}/> Get in touch</Link></div>
  </Reveal>
  <Reveal delay={150} className="social-row"><a href="https://github.com/SavvexCode" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><Link href="/about"><Sparkles size={16}/> About me</Link><Link href="/contact"><Mail size={16}/> Contact</Link><span className="social-location">MALAWI · MUBAS</span></Reveal>
 </section>
 <section className="home-work section-pad"><div className="home-section-head"><div><span className="eyebrow">01 / SELECTED PROJECTS</span><h2>Projects &amp; experiments.</h2></div><Link href="/projects" className="view-all">All projects <ArrowUpRight size={15}/></Link></div>
  <div className="home-project-grid">{projects.map(p=>{const Icon=p.icon;return <Reveal key={p.n} className="home-project-card"><div className="project-card-head"><span className="project-icon"><Icon size={21}/></span><span className="project-card-number">{p.n} / 02</span></div><span className="project-category">{p.category}</span><h3>{p.name}</h3><p>{p.description}</p><div className="stack-tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="home-project-actions"><Link href={p.href} className="card-link">Explore project <ArrowUpRight size={16}/></Link>{p.live&&<a href={p.live} target="_blank" rel="noreferrer" className="card-link live-project-link">Open live app <ArrowUpRight size={16}/></a>}</div></Reveal>})}</div>
 </section>
 <section className="home-focus section-pad"><div><span className="eyebrow">02 / WHAT INTERESTS ME</span><h2>Curious about<br/><span>what&apos;s underneath.</span></h2><p>My interests sit where software meets hardware, where systems connect, and where ideas become useful tools.</p><Link href="/skills" className="view-all">Explore my focus <ArrowUpRight size={15}/></Link></div><div className="interest-grid-cards">{interests.map((item,i)=>{const Icon=item.icon;return <div className="interest-card" key={item.label}><span>0{i+1}</span><Icon size={20}/><strong>{item.label}</strong></div>})}</div></section>
 <section className="home-bottom section-pad"><div><span className="eyebrow">HAVE SOMETHING IN MIND?</span><h2>Let&apos;s make<br/><span>something useful.</span></h2></div><Link href="/contact" className="button button-primary">Say hello <ArrowUpRight size={16}/></Link></section>
 </div>}

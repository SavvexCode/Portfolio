"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";

const links = [["/","Home"],["/about","About"],["/skills","Focus"],["/contact","Contact"]];
const projectLinks = [
  ["SavLink","/projects/savlink","Device connectivity"],
  ["Savvix","/projects/savvix","AI & community app"],
  ["SmartHomes Malawi","/projects/smarthomes","Real estate platform"],
  ["Cumpass AI","/projects/cumpass-ai","Campus chatbot"]
];

export function SiteNav(){
  const path = usePathname();
  const [open,setOpen] = useState(false);
  const [projectsOpen,setProjectsOpen] = useState(false);

  useEffect(()=>{setOpen(false);setProjectsOpen(false)},[path]);

  useEffect(()=>{
    if(!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event:KeyboardEvent)=>{if(event.key==="Escape"){setOpen(false);setProjectsOpen(false)}};
    window.addEventListener("keydown",onKey);
    return ()=>{
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown",onKey);
    };
  },[open]);

  return <header className="site-header">
    <div className="nav-wrap">
      <Link href="/" className="brand" aria-label="Savestar Banda home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">SAVESTAR BANDA</span></Link>
      <nav className="nav-links" aria-label="Main navigation">
        {links.map(([href,label])=><Link key={href} href={href} className={path===href?"nav-link active":"nav-link"}>{label}</Link>)}
        <div className="nav-dropdown-wrap">
          <button className={path.startsWith("/projects")?"nav-link nav-dropdown-trigger active":"nav-link nav-dropdown-trigger"} onClick={()=>setProjectsOpen(v=>!v)} aria-expanded={projectsOpen}>Projects <ChevronDown size={14}/></button>
          {projectsOpen&&<div className="nav-dropdown"><div className="dropdown-heading">PROJECTS</div><Link href="/projects" className="dropdown-project all-projects">All projects <ArrowUpRight size={14}/></Link>{projectLinks.map(([name,href,desc])=><Link href={href} className={path===href?"dropdown-project active":"dropdown-project"} key={href}><span><strong>{name}</strong><small>{desc}</small></span><ArrowUpRight size={14}/></Link>)}</div>}
        </div>
        <Link href="/contact" className="nav-cta">Let's talk <ArrowUpRight size={14}/></Link>
      </nav>
      <button className="menu-toggle" type="button" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="mobile-site-menu" onClick={()=>setOpen(v=>!v)}>{open?<X size={20}/>:<Menu size={20}/>}</button>
    </div>
    {open&&typeof document!=="undefined"&&createPortal(<div className="mobile-nav-backdrop">
      <button className="mobile-nav-scrim" type="button" aria-label="Close navigation" onClick={()=>setOpen(false)}/>
      <nav id="mobile-site-menu" className="mobile-nav-panel" aria-label="Mobile navigation">
        <div className="mobile-nav-head"><span>MENU</span><button type="button" onClick={()=>setOpen(false)} aria-label="Close menu"><X size={18}/></button></div>
        <div className="mobile-nav-section"><span className="mobile-nav-label">NAVIGATION</span>{links.map(([href,label],i)=><Link href={href} key={href} className={path===href?"mobile-nav-link active":"mobile-nav-link"}><span className="mobile-nav-index">0{i+1}</span>{label}<ArrowUpRight size={15}/></Link>)}</div>
        <div className="mobile-nav-section"><span className="mobile-nav-label">PROJECTS</span><Link href="/projects" className={path==="/projects"?"mobile-nav-link active":"mobile-nav-link"}><span className="mobile-nav-index">01</span>All projects<ArrowUpRight size={15}/></Link>{projectLinks.map(([name,href,desc],i)=><Link href={href} key={href} className={path===href?"mobile-nav-link sub active":"mobile-nav-link sub"}><span className="mobile-nav-index">0{i+2}</span><span className="mobile-nav-project-copy"><strong>{name}</strong><small>{desc}</small></span><ArrowUpRight size={15}/></Link>)}</div>
        <Link href="/contact" className="mobile-nav-contact">Let's talk <ArrowUpRight size={15}/></Link>
      </nav>
    </div>,document.body)}
  </header>;
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { Menu, X, ArrowUpRight, ChevronDown, Github } from "lucide-react";

const links = [["/","Home"],["/about","About"],["/projects","Projects"],["/skills","Focus"],["/contact","Contact"]];
const projectLinks = [
 ["SavLink","/projects/savlink","Device connectivity"],
 ["Savvix","/projects/savvix","AI & community app"],
 ["SmartHomes Malawi","/projects/smarthomes","Real estate platform"],
 ["Cumpass AI","/projects/cumpass-ai","Campus chatbot"]
];

export function SiteNav(){
 const path=usePathname();
 const [open,setOpen]=useState(false);
 const [projectsOpen,setProjectsOpen]=useState(false);
 useEffect(()=>{setOpen(false);setProjectsOpen(false)},[path]);
 useEffect(()=>{const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);setProjectsOpen(false)}};window.addEventListener("keydown",onKey);return()=>window.removeEventListener("keydown",onKey)},[]);
 return <header className="site-header">
  <div className="nav-wrap">
   <Link href="/" className="brand" aria-label="Savestar Banda home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">SAVESTAR BANDA</span></Link>
   <nav className="nav-links" aria-label="Main navigation">
    {links.filter(([href])=>href!=="/projects").map(([href,label])=><Link key={href} href={href} className={path===href?"nav-link active":"nav-link"}>{label}</Link>)}
    <div className="nav-dropdown-wrap">
     <button className={path.startsWith("/projects")?"nav-link nav-dropdown-trigger active":"nav-link nav-dropdown-trigger"} onClick={()=>setProjectsOpen(v=>!v)} aria-expanded={projectsOpen}>Projects <ChevronDown size={14}/></button>
     {projectsOpen&&<div className="nav-dropdown"><div className="dropdown-heading"><span>PROJECTS</span><Link href="/projects">All work <ArrowUpRight size={13}/></Link></div>{projectLinks.map(([name,href,desc],i)=><Link href={href} className="dropdown-project" key={href}><span className="dropdown-index">0{i+1}</span><span><strong>{name}</strong><small>{desc}</small></span><ArrowUpRight size={14}/></Link>)}</div>}
    </div>
    <Link href="/contact" className="nav-cta">Let's talk <ArrowUpRight size={14}/></Link>
   </nav>
   <button className="menu-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X size={20}/>:<Menu size={20}/>}</button>
  </div>
  {open&&<div className="mobile-nav-backdrop" onClick={()=>setOpen(false)}><nav className="mobile-nav-panel" aria-label="Mobile navigation" onClick={(e:MouseEvent<HTMLElement>)=>e.stopPropagation()}><div className="mobile-nav-head"><span>EXPLORE</span><button onClick={()=>setOpen(false)} aria-label="Close menu"><X size={18}/></button></div>{links.map(([href,label],i)=><Link href={href} key={href} className={path===href?"mobile-nav-link active":"mobile-nav-link"}><span>0{i+1}</span>{label}<ArrowUpRight size={15}/></Link>)}<div className="mobile-nav-projects"><span className="mobile-nav-label">FEATURED BUILDS</span>{projectLinks.map(([name,href,desc],i)=><Link href={href} key={href}><span>0{i+1}</span><strong>{name}</strong><small>{desc}</small></Link>)}</div><a className="mobile-nav-github" href="https://github.com/SavvexCode" target="_blank" rel="noreferrer"><Github size={15}/> GitHub profile <ArrowUpRight size={13}/></a></nav></div>}
 </header>;
}

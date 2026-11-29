"use client";
import {useEffect,useState} from "react";
import {growthModules,industryPacks,suggestedModules} from "@/lib/growth-capabilities";
export default function Capabilities(){
 const [access,setAccess]=useState<"loading"|"allowed"|"denied">("loading");
 const [selected,setSelected]=useState<string[]>([]);
 const [query,setQuery]=useState("");
 useEffect(()=>{fetch("/api/workspace/profile",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(d=>setAccess(d?.authenticated&&d?.profile?"allowed":"denied")).catch(()=>setAccess("denied"));},[]);
 if(access!=="allowed")return <main className="container py-5"><a href="/">Growth</a><p>{access==="loading"?"Laster…":"Logg inn i en virksomhet for å bruke planleggeren."}</p></main>;
 const match=(s:string)=>s.toLocaleLowerCase("nb-NO").includes(query.trim().toLocaleLowerCase("nb-NO"));
 return <main className="container py-5"><a href="/">← Growth</a><h1 className="my-4">Funksjoner og bransjepakker</h1><p>Velg flere bransjer og se anbefalte funksjoner. Dette er en planlegger, ikke kjøp eller aktivering.</p><label className="d-block mb-4">Søk<input className="form-control" type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label><div className="row g-3">{industryPacks.filter(p=>match([p.title,...p.capabilities].join(" "))).map(p=><div className="col-md-6 col-lg-4" key={p.id}><article className="border rounded p-3 h-100"><label><input type="checkbox" checked={selected.includes(p.id)} onChange={e=>setSelected(old=>e.target.checked?Array.from(new Set([...old,p.id])):old.filter(id=>id!==p.id))}/> {p.title}</label><ul className="mt-3">{p.capabilities.map(c=><li key={c}>{c}</li>)}</ul><small>Planlagte bransjefunksjoner</small></article></div>)}</div><section className="my-5"><h3>Anbefalt oppsett</h3>{suggestedModules(selected).map(m=><p key={m.id}>{m.title} – {m.description}</p>)}</section><section><h3>Modulkatalog</h3>{growthModules.filter(m=>match(m.title+" "+m.description)).map(m=><article className="border-bottom py-3" key={m.id}><strong>{m.title}</strong><p>{m.description}</p>{m.href?<a href={m.href}>Åpne</a>:<small>Se arbeidsflaten eller utviklingsplanen for status</small>}</article>)}</section></main>;
}

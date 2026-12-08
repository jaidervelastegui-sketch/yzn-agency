"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [["Inicio","/"],["Agencia","/agencia"],["Servicios","/servicios"],["Proceso","/proceso"],["Portafolio","/portfolio"],["Contacto","/contacto"]];
export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    function escape(event) {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  return <header className="site-header"><a className="skip" href="#contenido">Saltar al contenido</a><nav aria-label="Principal"><Link className="wordmark" href="/" onClick={()=>setOpen(false)}>YZN</Link><button ref={toggle} className="menu-toggle" aria-controls="site-menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open ? "Cerrar" : "Menú"}</button><div id="site-menu" data-open={open}>{links.map(([label,url])=><Link key={url} href={url} aria-current={(pathname===url || (url!=="/" && pathname.startsWith(url+"/"))) ? "page" : undefined} onClick={()=>setOpen(false)}>{label}</Link>)}</div></nav></header>;
}

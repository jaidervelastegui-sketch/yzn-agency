"use client";
import { useState } from "react";

const whatsapp = "https://wa.me/593963102357";
export default function Brief({ project }) {
  const [opened, setOpened] = useState(false);
  function openWhatsApp(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const message = ["Hola, YZN. Soy " + fields.get("name").trim() + ".", fields.get("message").trim()].join("\n\n");
    window.open(whatsapp + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    setOpened(true);
  }
  return <form className="brief" method="dialog" onSubmit={openWhatsApp}>
    <label>Tu nombre<input autoComplete="given-name" name="name" required maxLength={100}/></label>
    <label>Sobre tu proyecto<textarea name="message" defaultValue={project ? "Me interesa una producción como " + project + ". " : ""} rows={5} required minLength={10} maxLength={1200}/></label>
    <p>Revisa y envía tu mensaje en WhatsApp.</p>
    <button className="pill">Continuar en WhatsApp ↗</button>
    <p role="status">{opened ? "Si la conversación no se abrió, usa el enlace directo de abajo." : ""}</p>
    <a href={whatsapp}>Escribir directamente al +593 96 310 2357</a>
  </form>;
}
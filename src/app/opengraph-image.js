import { ImageResponse } from "next/og";
export const size={width:1200,height:630};
export const contentType="image/png";
export const alt="YZN · Agencia creativa en Tulcán";
export default function Image(){return new ImageResponse(<div style={{display:"flex",flexDirection:"column",justifyContent:"space-between",width:"100%",height:"100%",padding:70,color:"white",background:"linear-gradient(120deg,#100c15,#472950)"}}><span style={{fontSize:36}}>Tulcán · Ecuador</span><strong style={{fontSize:180}}>YZN</strong><span style={{fontSize:40}}>Producción audiovisual y estrategia digital</span></div>,size);}
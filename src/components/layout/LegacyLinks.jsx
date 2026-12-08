"use client";
import {useEffect} from "react";
import {useRouter} from "next/navigation";
const routes={inicio:"/",agencia:"/agencia",servicios:"/servicios",planes:"/servicios",proceso:"/proceso",portafolio:"/portfolio",testimonios:"/portfolio",contacto:"/contacto"};
export default function LegacyLinks(){const router=useRouter();useEffect(()=>{function go(){const path=routes[location.hash.slice(1)];if(path)router.replace(path);}go();window.addEventListener("hashchange",go);return ()=>window.removeEventListener("hashchange",go);},[router]);return null;}
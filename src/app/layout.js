import Link from "next/link";
import SiteNav from "@/components/layout/SiteNav";
import "./globals.css";
import "./site.css";
export const metadata = {metadataBase:new URL("https://yzn-agency.vercel.app"),title:{default:"YZN | Agencia creativa en Tulcán",template:"%s · YZN"},description:"Producción audiovisual, branding y estrategia digital para marcas y creadores en Tulcán, Ecuador."};
export default function RootLayout({children}) {
 return <html lang="es"><body><SiteNav/><main id="contenido" tabIndex={-1}>{children}</main><footer className="site-foot"><strong>YZN</strong><span>Tulcán, Ecuador</span><Link href="/portfolio">Portafolio</Link><Link href="/contacto">Contacto</Link></footer></body></html>;
}
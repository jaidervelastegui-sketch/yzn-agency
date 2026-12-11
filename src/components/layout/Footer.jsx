import Container from "@/components/ui/Container";
import { getWhatsAppHref } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="footer" data-motion-section="footer">
      <Container className="wrap">
        <img src="/logo-white.jpg" alt="YZN" data-motion-item height={42} />
        <p data-motion-item>
          Producción audiovisual · Branding · Crecimiento
        </p>
        <p data-motion-item>
          © 2026 · Tulcán, Ecuador
        </p>
      </Container>
    </footer>
  );
}
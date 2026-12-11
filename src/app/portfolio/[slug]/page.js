import { notFound } from "next/navigation";
import { LenisController, MotionController } from "@/components/animations";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageShell from "@/components/layout/PageShell";
import {
  getAccreditedProjects,
  getPublicProjectBySlug,
  getAdjacentPublicProjects,
} from "@/data/portfolio";
import PortfolioHero from "@/components/portfolio/PortfolioHero";
import PortfolioInfo from "@/components/portfolio/PortfolioInfo";
import PortfolioGallery from "@/components/portfolio/PortfolioGallery";
import PortfolioNavigation from "@/components/portfolio/PortfolioNavigation";
import PortfolioCTA from "@/components/portfolio/PortfolioCTA";

export async function generateStaticParams() {
  // Only generate static pages for accredited (public) projects
  return getAccreditedProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getPublicProjectBySlug(slug);
  if (!project) return {};

  const canonical = `/portfolio/${project.slug}`;

  return {
    alternates: { canonical, languages: { es: canonical, 'x-default': canonical } },
    title: `${project.title} | YZN`,
    description: project.description,
    openGraph: {
      url: canonical,
      title: `${project.title} | YZN`,
      description: project.description,
      type: "article",
      images: ['/og-image.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | YZN`,
      description: project.description,
      images: ['/og-image.png'],
    },
  };
}

export default async function PortfolioPage({ params }) {
  const { slug } = await params;
  const project = getPublicProjectBySlug(slug);

  if (!project) notFound();

  // Use adjacent public projects for navigation (only accredited)
  const adjacent = getAdjacentPublicProjects(slug);

  return (
    <PageShell>
      <LenisController />
      <MotionController />
      <Navbar />
      <main>
        <PortfolioHero project={project} />
        <PortfolioInfo project={project} />
        <PortfolioGallery project={project} />
        <PortfolioNavigation prev={adjacent.prev} next={adjacent.next} />
        <PortfolioCTA />
      </main>
      <Footer />
    </PageShell>
  );
}
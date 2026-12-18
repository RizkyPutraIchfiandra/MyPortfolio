import { createFileRoute } from "@tanstack/react-router";
import { Code2, Palette } from "lucide-react";
import { devProjects, figmaProjects } from "@/data/portfolio";
import { Topbar } from "@/components/site/Topbar";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { FlowSection } from "@/components/site/FlowSection";
import { LensStat } from "@/components/site/LensStat";
import { AboutBento } from "@/components/site/AboutBento";
import { EducationSection } from "@/components/site/EducationSection";
import { Capabilities } from "@/components/site/Capabilities";
import { Process } from "@/components/site/Process";
import { Faq } from "@/components/site/Faq";
import { ContactSection } from "@/components/site/ContactSection";
import { CombCta } from "@/components/site/CombCta";
import { EdgeDeco } from "@/components/site/EdgeDeco";
import { useReveal } from "@/components/site/useReveal";
import { ProjectGallery } from "@/components/ProjectGallery";
import Footer from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Rizky Putra Ichfiandra — Software Engineer & UI Designer" },
      {
        name: "description",
        content:
          "Portfolio of Rizky Putra Ichfiandra (Andra) — crafting functional web applications, intuitive UI designs, and applied AI/ML systems.",
      },
    ],
  }),
});

function Index() {
  useReveal();

  return (
    <div className="page">
      <Topbar />
      <main>
        <Hero />
        <Marquee />
        <FlowSection />
        <LensStat />
        <AboutBento />
        <Capabilities />

        <section className="sec" id="projects" aria-labelledby="work-title">
          <EdgeDeco variant="work" />
          <div className="wrap">
            <header className="sechead rv">
              <span className="eyebrow">Selected work</span>
              <h2 id="work-title">
                Proyek <em>pilihan.</em>
              </h2>
              <p className="lead">
                Desain Figma dan kode yang sudah rilis — klik salah satu buat lihat detailnya.
              </p>
            </header>

            <h3 className="subhead rv">
              <Palette aria-hidden="true" /> Design — Figma
              <span>{figmaProjects.length} projects</span>
            </h3>
            <ProjectGallery items={figmaProjects} />

            <h3 className="subhead rv">
              <Code2 aria-hidden="true" /> Development — Code
              <span>{devProjects.length} projects</span>
            </h3>
            <ProjectGallery items={devProjects} offset={figmaProjects.length} />
          </div>
        </section>

        <EducationSection />
        <Process />
        <Faq />
        <ContactSection />
        <CombCta />
      </main>
      <Footer />
    </div>
  );
}

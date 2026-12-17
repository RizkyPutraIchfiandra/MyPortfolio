import { ArrowUpRight, Heart } from "lucide-react";

const cols = [
  {
    title: "Jelajahi",
    links: [
      { label: "Home", href: "#top" },
      { label: "About", href: "#about" },
      { label: "Work", href: "#projects" },
      { label: "Education", href: "#education" },
    ],
  },
  {
    title: "Proses",
    links: [
      { label: "Cara kerja", href: "#flow" },
      { label: "Kemampuan", href: "#capabilities" },
      { label: "Proses", href: "#process" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Sosial",
    links: [
      { label: "GitHub", href: "https://github.com/RizkyPutraIchfiandra", ext: true },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/ichfiandra/", ext: true },
      { label: "Email", href: "mailto:putrarizky0206@gmail.com" },
    ],
  },
  {
    title: "Kontak",
    links: [
      { label: "Start a project", href: "#contact" },
      { label: "Download CV", href: "/CV-Rizky-Putra-Ichfiandra.pdf", ext: true },
      {
        label: "Cileungsi, ID",
        href: "https://www.google.com/maps/search/?api=1&query=Harvest+City+Cileungsi+Sweet+Hortensia",
        ext: true,
      },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__in">
        <div className="foot__grid">
          <div className="foot__brand">
            <a className="brand" href="#top" aria-label="Andra — back to top">
              <span className="brand__mark" aria-hidden="true">
                A
              </span>
              ANDRA.DEV
            </a>
            <p>
              Design and code for web products that feel right — from first wireframe to last
              deploy.
            </p>
            <a className="btn btn--light btn--md" href="#contact">
              Start a project <ArrowUpRight className="btn__arw" />
            </a>
          </div>

          <nav className="foot__cols" aria-label="Footer">
            {cols.map((col) => (
              <div className="foot__col" key={col.title}>
                <h4>{col.title}</h4>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...("ext" in l && l.ext ? { target: "_blank", rel: "noreferrer" } : {})}
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="foot__bar">
          <p>© 2026 Rizky Putra Ichfiandra. All rights reserved.</p>
          <span className="foot__live">
            <i aria-hidden="true" /> Available for work
          </span>
          <span className="foot__heart">
            Built with <Heart aria-hidden="true" /> for the web
          </span>
        </div>
      </div>
    </footer>
  );
}

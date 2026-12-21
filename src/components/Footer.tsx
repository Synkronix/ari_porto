import { Code, Mail, Terminal } from 'lucide-react';
import { useViewMode } from '../context/ViewModeContext';
import { contact, site } from '../data/portfolio';
import { Magnetic } from './ui/Magnetic';

const year = new Date().getFullYear();

export function Footer() {
  const { mode } = useViewMode();

  return (
    <footer className="relative border-t border-line">
      {mode === 'SYSTEM' && <div aria-hidden="true" className="ruler h-2 w-full opacity-60" />}

      <div className="container-page py-12 md:py-14">
        <div className="mb-10 grid gap-8 md:grid-cols-3">
          <div>
            <div className="font-mono text-sm font-semibold tracking-wider text-ink">{site.name}</div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-2">{site.footer.bio}</p>
          </div>

          <div>
            <h3 className="mb-4 text-mono-label text-accent">{site.footer.connectLabel}</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Magnetic strength={0.2}>
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-ink-2 transition-colors duration-150 hover:text-accent"
                  >
                    <Code className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </a>
                </Magnetic>
              </li>
              {contact.linkedinUrl && (
                <li>
                  <Magnetic strength={0.2}>
                    <a
                      href={contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-ink-2 transition-colors duration-150 hover:text-accent"
                    >
                      <Terminal className="h-4 w-4" aria-hidden="true" />
                      LinkedIn
                    </a>
                  </Magnetic>
                </li>
              )}
              <li>
                <Magnetic strength={0.2}>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 text-ink-2 transition-colors duration-150 hover:text-accent"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {contact.email}
                  </a>
                </Magnetic>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-mono-label text-accent">{site.footer.colophonLabel}</h3>
            <ul className="space-y-1.5 font-mono text-xs text-ink-2">
              {site.footer.colophon.map((item) => (
                <li key={item}>→ {item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-muted md:flex-row md:items-center md:justify-between">
          <span>
            © {year} {site.name}. {site.footer.rights}
          </span>
          <span className="font-mono">
            Engineered with <span className="text-hydro">precision</span> &{' '}
            <span className="text-accent">craft</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

import { useOutletContext } from "react-router";
import type { Route } from "./+types/home";
import type { ThemeContext } from "../types/context";
import Header from "../components/Header";
import { Mail, Github, Linkedin } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Raul Zanardo" },
    {
      name: "description",
      content:
        "Developer & Engineer — Building digital products with React, Flutter, and playing around with hardware and interactive devices.",
    },
  ];
}

export default function Home() {
  const { isDark, setIsDark } = useOutletContext<ThemeContext>();

  const textColor = isDark ? "text-text-primary-dark" : "text-text-primary";
  const subtleColor = isDark
    ? "text-text-secondary-dark"
    : "text-text-secondary";
  const linkColor = isDark ? "text-primary-dark" : "text-primary";
  const sectionBorder = isDark ? "border-white/10" : "border-black/10";

  return (
    <div
      className={`min-h-screen ${
        isDark ? "dark bg-background-dark" : "bg-background"
      }`}
    >
      <Header isDark={isDark} setIsDark={setIsDark} />
      <main className="max-w-3xl mx-auto px-5 py-10 sm:py-14">
        <div className="space-y-8">
          <section className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1
                className={`text-3xl sm:text-4xl font-bold tracking-tight ${textColor}`}
              >
                Raul Zanardo
              </h1>
              <p className={`${subtleColor} mt-3 text-lg leading-relaxed`}>
                Developer, Engineer & Musician — Building digital products with
                React, Flutter, and playing around with hardware and interactive
                devices.
              </p>
            </div>
            <img
              src="https://raw.githubusercontent.com/raulzanardo/curriculo-flutter/master/build/web/assets/assets/images/photo.png"
              alt="Raul Zanardo"
              className={`h-20 w-20 shrink-0 rounded-full border-4 object-cover shadow-sm sm:h-28 sm:w-28 ${
                isDark ? "border-white/10" : "border-white"
              }`}
              onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </section>

          <section className={`border-t ${sectionBorder} pt-6`}>
            <h2 className={`text-lg font-bold ${textColor}`}>About</h2>
            <p className={`${subtleColor} mt-2 leading-relaxed`}>
              Frontend, Mobile, and Backend Developer with over 5 years of
              experience creating digital products for web and mobile.
              Specialist in Flutter, React, and NestJS, with strong focus on
              UX/UI, performance, and code quality.
            </p>
          </section>

          <section className={`border-t ${sectionBorder} pt-6`}>
            <h2 className={`text-lg font-bold ${textColor}`}>Portfolios</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href="https://raulzanardo.github.io/curriculo-flutter/"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center rounded-md border px-4 py-2 text-sm font-medium transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:bg-white/5 ${
                  isDark ? "border-white/15" : "border-black/15"
                } ${linkColor}`}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0 text-[#54c5f8] pr-2"
                >
                  <path
                    fill="currentColor"
                    d="M14.4 0 0 14.4l4.8 4.8L24 0h-9.6z"
                  />
                  <path
                    fill="currentColor"
                    d="m14.4 14.4-4.8 4.8 4.8 4.8H24l-9.6-9.6z"
                  />
                </svg>
                Flutter portfolio
              </a>
              <a
                href="https://raulzanardo.github.io/curriculo-react/"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center rounded-md border px-4 py-2 text-sm font-medium transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:hover:bg-white/5 ${
                  isDark ? "border-white/15" : "border-black/15"
                } ${linkColor}`}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0 text-[#61dafb] pr-2"
                >
                  <g fill="none" stroke="currentColor" strokeWidth="1.5">
                    <ellipse cx="12" cy="12" rx="10" ry="3.8" />
                    <ellipse
                      cx="12"
                      cy="12"
                      rx="10"
                      ry="3.8"
                      transform="rotate(60 12 12)"
                    />
                    <ellipse
                      cx="12"
                      cy="12"
                      rx="10"
                      ry="3.8"
                      transform="rotate(120 12 12)"
                    />
                  </g>
                  <circle cx="12" cy="12" r="1.6" fill="currentColor" />
                </svg>
                React portfolio
              </a>
            </div>
          </section>

          <section className={`border-t ${sectionBorder} pt-6`}>
            <h2 className={`text-lg font-bold ${textColor}`}>Contact</h2>
            <div className="mt-3 flex flex-col gap-3">
              <a
                href="mailto:raulzanardo@gmail.com"
                className={`${linkColor} inline-flex w-fit items-center gap-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`}
              >
                <Mail size={16} />
                raulzanardo@gmail.com
              </a>
              <a
                href="https://github.com/raulzanardo"
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkColor} inline-flex w-fit items-center gap-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`}
              >
                <Github size={16} />
                github.com/raulzanardo
              </a>
              <a
                href="https://www.linkedin.com/in/raulzanardo/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkColor} inline-flex w-fit items-center gap-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`}
              >
                <Linkedin size={16} />
                linkedin.com/in/raulzanardo
              </a>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

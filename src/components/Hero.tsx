import React, { useEffect, useState } from "react";
import { ChevronDownIcon, FileTextIcon, PlayCircleIcon } from "lucide-react";
import { useLanguage } from "../lib/i18n";
interface HeroProps {
  onOpenCV?: () => void;
}
export function Hero({ onOpenCV }: HeroProps) {
  const { t } = useLanguage();
  const [visibleChars, setVisibleChars] = useState(0);
  const [showBody, setShowBody] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);
  const [showClosing, setShowClosing] = useState(false);
  const firstLine = "const developer = {";
  const totalChars = firstLine.length;
  const codeBody = [
    {
      key: "name",
      value: `'${t("hero.name")}'`,
    },
    {
      key: "role",
      value: `'${t("hero.role")}'`,
    },
    {
      key: "experience",
      value: `'${t("hero.experience")}'`,
    },
    {
      key: "passion",
      value: `'${t("hero.passion")}'`,
    },
  ];

  useEffect(() => {
    setVisibleChars(0);
    setShowBody(false);
    setVisibleLines(0);
    setShowClosing(false);
  }, [t("hero.name")]);
  useEffect(() => {
    if (visibleChars < totalChars) {
      const timer = setTimeout(() => setVisibleChars((v) => v + 1), 50);
      return () => clearTimeout(timer);
    } else if (!showBody) {
      const timer = setTimeout(() => setShowBody(true), 300);
      return () => clearTimeout(timer);
    }
  }, [visibleChars, showBody, totalChars]);
  useEffect(() => {
    if (showBody && visibleLines < codeBody.length) {
      const timer = setTimeout(() => setVisibleLines((v) => v + 1), 200);
      return () => clearTimeout(timer);
    } else if (showBody && visibleLines === codeBody.length && !showClosing) {
      const timer = setTimeout(() => setShowClosing(true), 200);
      return () => clearTimeout(timer);
    }
  }, [showBody, visibleLines, showClosing, codeBody.length]);
  const renderFirstLine = () => {
    const shown = firstLine.slice(0, visibleChars);
    return shown.split("").map((ch, i) => {
      let color = "var(--color-text-muted)";
      if (i < 6) color = "var(--color-cyan)";
      else if (i >= 6 && i < 15) color = "var(--color-text)";
      return (
        <span
          key={i}
          style={{
            color,
          }}
        >
          {ch}
        </span>
      );
    });
  };
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center px-4 sm:px-6 pt-16"
    >
      <div className="relative z-10 max-w-5xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Left: Code block */}
          <div className="lg:col-span-3">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs t-muted">
              <span className="inline-block w-3 h-3 rounded-full bg-red-500/80" />
              <span className="inline-block w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="inline-block w-3 h-3 rounded-full bg-green-500/80" />
              <span
                className="ml-3"
                style={{
                  color: "var(--color-text-muted)",
                }}
              >
                ~/asadbek/portfolio
              </span>
            </div>

            <div className="glass rounded-xl p-6 sm:p-8 glow-green">
              <pre className="font-mono text-sm sm:text-base md:text-lg leading-relaxed overflow-x-auto">
                <div className="flex">
                  <span className="line-number w-8 text-right mr-4 text-xs">
                    1
                  </span>
                  <span>
                    {renderFirstLine()}
                    {visibleChars < totalChars && (
                      <span
                        className="cursor-blink font-bold"
                        style={{
                          color: "var(--color-green)",
                        }}
                      >
                        |
                      </span>
                    )}
                  </span>
                </div>
                {showBody &&
                  codeBody.map((line, idx) => (
                    <div
                      key={line.key}
                      className={`flex transition-all duration-300 ${idx < visibleLines ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
                    >
                      <span className="line-number w-8 text-right mr-4 text-xs">
                        {idx + 2}
                      </span>
                      <span className="ml-6">
                        <span
                          style={{
                            color: "var(--color-cyan)",
                          }}
                        >
                          {line.key}
                        </span>
                        <span
                          style={{
                            color: "var(--color-text-muted)",
                          }}
                        >
                          :{" "}
                        </span>
                        <span
                          style={{
                            color: "var(--color-green)",
                          }}
                        >
                          {line.value}
                        </span>
                        <span
                          style={{
                            color: "var(--color-text-muted)",
                          }}
                        >
                          ,
                        </span>
                      </span>
                    </div>
                  ))}
                {showClosing && (
                  <div className="flex transition-all duration-300">
                    <span className="line-number w-8 text-right mr-4 text-xs">
                      {codeBody.length + 2}
                    </span>
                    <span
                      style={{
                        color: "var(--color-text-muted)",
                      }}
                    >
                      {"};"}
                    </span>
                    <span
                      className="cursor-blink font-bold ml-1"
                      style={{
                        color: "var(--color-green)",
                      }}
                    >
                      |
                    </span>
                  </div>
                )}
              </pre>
            </div>

            <div
              className={`mt-8 flex flex-col sm:flex-row gap-3 transition-all duration-500 delay-300 ${showClosing ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg border font-mono text-sm transition-colors duration-200"
                style={{
                  borderColor: "var(--color-green)",
                  color: "var(--color-green)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "rgba(0,255,136,0.1)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                {t("hero.viewWork")}
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-mono text-sm font-semibold transition-colors duration-200"
                style={{
                  background: "var(--color-green)",
                  color: "var(--color-base)",
                }}
              >
                {t("hero.contactMe")}
              </a>
              <button
                onClick={onOpenCV}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-mono text-sm transition-colors duration-200 t-muted"
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-cyan)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--color-text-muted)")
                }
              >
                <FileTextIcon className="w-4 h-4" />
                {t("hero.downloadCV")}
              </button>
            </div>
          </div>

          {/* Right: Profile photo */}
          <div
            className={`lg:col-span-2 flex justify-center transition-all duration-700 delay-500 ${showClosing ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="relative">
              <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-2xl overflow-hidden glass glow-green">
                {/* PLACEHOLDER: Replace with your photo */}
                <img
                  src="https://picsum.photos/seed/asadbek-profile/400/400"
                  alt="Asadbek Rejabboyev"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div
                className="absolute -top-3 -right-3 w-8 h-8 rounded-lg border-2 animate-float"
                style={{
                  borderColor: "var(--color-green)",
                  opacity: 0.5,
                }}
              />

              <div
                className="absolute -bottom-3 -left-3 w-6 h-6 rounded-full animate-float"
                style={{
                  background: "var(--color-cyan)",
                  opacity: 0.3,
                  animationDelay: "1s",
                }}
              />

              <div
                className="absolute top-1/2 -right-6 w-4 h-4 rounded-sm animate-float"
                style={{
                  background: "var(--color-orange)",
                  opacity: 0.4,
                  animationDelay: "2s",
                }}
              />
            </div>
          </div>
        </div>

        <div
          className={`mt-12 flex justify-center transition-all duration-500 delay-700 ${showClosing ? "opacity-100" : "opacity-0"}`}
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("about")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="t-muted animate-bounce transition-colors"
            aria-label="Scroll down"
          >
            <ChevronDownIcon className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
}

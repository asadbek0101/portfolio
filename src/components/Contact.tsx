import React, { Children } from "react";
import { motion } from "framer-motion";
import { MailIcon, GithubIcon, LinkedinIcon, SendIcon } from "lucide-react";
import { useLanguage } from "../lib/i18n";
const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};
export function Contact() {
  const { t } = useLanguage();
  const links = [
    {
      href: "mailto:asadbekrejabboyev.developer@gmail.com",
      icon: MailIcon,
      label: t("contact.email"),
      sub: t("contact.email.sub"),
      color: "var(--color-green)",
    },
    {
      href: "https://github.com/asadbek0101",
      icon: GithubIcon,
      label: t("contact.github"),
      sub: t("contact.github.sub"),
      color: "var(--color-text-muted)",
    },
    {
      href: "https://www.linkedin.com/in/asadbek-rejabboyev-141916292/",
      icon: LinkedinIcon,
      label: t("contact.linkedin"),
      sub: t("contact.linkedin.sub"),
      color: "var(--color-cyan)",
    },
    {
      href: "https://t.me/rejabboyev001",
      icon: SendIcon,
      label: t("contact.telegram"),
      sub: t("contact.telegram.sub"),
      color: "var(--color-cyan)",
    },
  ];

  return (
    <section id="contact" className="relative z-10 py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            x: -20,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mb-6"
        >
          <h2
            className="font-mono text-2xl sm:text-3xl font-bold"
            style={{
              color: "var(--color-text)",
            }}
          >
            <span
              style={{
                color: "var(--color-green)",
              }}
            >
              ~/
            </span>
            {t("contact.title")} <span className="t-muted">$</span>
            <span
              className="cursor-blink ml-1"
              style={{
                color: "var(--color-green)",
              }}
            >
              _
            </span>
          </h2>
        </motion.div>

        <motion.p
          initial={{
            opacity: 0,
            y: 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
            delay: 0.1,
          }}
          className="text-lg mb-12 max-w-xl t-muted"
        >
          {t("contact.subtitle")}
          <span
            className="cursor-blink ml-1"
            style={{
              color: "var(--color-green)",
            }}
          >
            _
          </span>
        </motion.p>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <motion.div key={link.label} variants={fadeUp}>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="glass rounded-xl p-5 flex items-center gap-4 group hover:scale-[1.03] transition-all duration-300 block"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                    style={{
                      background: `color-mix(in srgb, ${link.color} 15%, transparent)`,
                    }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{
                        color: link.color,
                      }}
                    />
                  </div>
                  <div>
                    <div
                      className="font-mono text-sm font-semibold"
                      style={{
                        color: "var(--color-text)",
                      }}
                    >
                      {link.label}
                    </div>
                    <div className="text-xs t-muted">{link.sub}</div>
                  </div>
                </a>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.footer
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
            delay: 0.3,
          }}
          className="mt-24 pt-8 text-center"
          style={{
            borderTop: "1px solid var(--color-border)",
          }}
        >
          <p className="font-mono text-xs t-muted">
            © 2024 Asadbek Rejabboyev. {t("contact.footer")}
            <span
              className="cursor-blink ml-1"
              style={{
                color: "var(--color-green)",
                opacity: 0.4,
              }}
            >
              _
            </span>
          </p>
        </motion.footer>
      </div>
    </section>
  );
}

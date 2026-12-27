"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { WSMark } from "@/components/Portfolio/WSMark";

const links = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#resume" },
  { label: "Work", href: "/#projects" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export default function ResponsiveNav() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const closeMenu = () => dialog.current?.close();
  const trapFocus = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;
    const controls =
      event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  return (
    <header className="site-header">
      <div className="header-inner page-width">
        <Link href="/" className="wordmark" aria-label="Wildan Silki, home">
          <WSMark />
          <span>Wildan Silki</span>
        </Link>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(event) => {
                if (
                  window.location.hash &&
                  link.href ===
                  window.location.pathname + window.location.hash
                ) {
                  event.preventDefault();
                  document
                    .querySelector(window.location.hash)
                    ?.scrollIntoView();
                }
              }}
              aria-current={
                link.href === "/blog" && pathname.startsWith("/blog")
                  ? "page"
                  : undefined
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          ref={trigger}
          className="menu-trigger"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => {
            dialog.current?.showModal();
            setOpen(true);
          }}
        >
          Menu
          <span aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>
      <dialog
        id="mobile-navigation"
        ref={dialog}
        className="navigation-dialog"
        aria-label="Navigation"
        onKeyDown={trapFocus}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="mobile-menu-inner">
          <div className="mobile-menu-top">
            <span>Wildan Silki</span>
            <button type="button" onClick={closeMenu}>
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  closeMenu();
                  if (
                    window.location.hash &&
                    link.href ===
                    window.location.pathname + window.location.hash
                  ) {
                    event.preventDefault();
                    requestAnimationFrame(() =>
                      document
                        .querySelector(window.location.hash)
                        ?.scrollIntoView(),
                    );
                  }
                }}
              >
                <span className="menu-number" aria-hidden="true">
                  0{index + 1}
                </span>
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="secondary-text">
            Software engineer.
            <br />
            Based in Indonesia.
          </p>
        </div>
      </dialog>
    </header>
  );
}

"use client";

import { useState, type FormEvent } from "react";

export default function Contact() {
  const [messageUrl, setMessageUrl] = useState("");
  const compose = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = `Hello Wildan,\n\n${String(form.get("message")).trim()}\n\n${String(form.get("name")).trim()}\n${String(form.get("email")).trim()}\nSubject: ${String(form.get("subject")).trim()}`;
    const url = `https://wa.me/6281232522276?text=${encodeURIComponent(message)}`;
    setMessageUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="page-width">
        <h2 id="contact-title">Let’s talk.</h2>
        <div className="contact-bottomline">
          <a
            className="contact-email"
            href="mailto:contact.wildansilki@gmail.com"
          >
            contact.wildansilki@gmail.com
          </a>
          <div className="social-links">
            <a
              href="https://github.com/silkiy"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/wildan-silki-69768a272/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://www.instagram.com/project_silki/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram ↗
            </a>
          </div>
        </div>
        <details className="contact-compose disclosure">
          <summary>
            <span>Prefer WhatsApp? Write a message.</span>
            <span className="disclosure-sign" aria-hidden="true" />
          </summary>
          <noscript>
            <p className="no-script-help">
              You can write to me directly in WhatsApp.{" "}
              <a
                href="https://wa.me/6281232522276"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open WhatsApp
              </a>
            </p>
          </noscript>
          <form onSubmit={compose} className="contact-form">
            <div className="form-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                required
                maxLength={100}
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Your email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
              />
            </div>
            <div className="form-field full-width">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                required
                maxLength={160}
              />
            </div>
            <div className="form-field full-width">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                maxLength={2500}
              />
            </div>
            <button className="solid-button" type="submit">
              Continue to WhatsApp
            </button>
            <p className="form-help">
              You can review the message in WhatsApp before sending.
            </p>
            {messageUrl && (
              <p className="form-result" role="status">
                Message ready.{" "}
                <a href={messageUrl} target="_blank" rel="noopener noreferrer">
                  Open WhatsApp
                </a>{" "}
                if a new tab did not appear.
              </p>
            )}
          </form>
        </details>
      </div>
    </section>
  );
}

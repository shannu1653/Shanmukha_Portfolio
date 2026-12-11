import React, { useState } from "react";
import { motion } from "framer-motion";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { MailOpen, RotateCcw } from "lucide-react";
import emailjs from "@emailjs/browser";
import { EASE, InkButton, PageHeader, useMediaQuery } from "@/components/editorial/EditorialUI";

import "../CSS/Contact.css";
import "../index.css";

const QUICK_LINKS = [
  { img: "/github.png", title: "GitHub", link: "https://github.com/shannu1653" },
  { img: "/linkedin.png", title: "LinkedIn", link: "https://www.linkedin.com/in/shanmukhapenta/" },
  { img: "/gmail.png", title: "Email", link: "mailto:pentashanmukha2002@gmail.com" },
  { img: "/whatsapp.png", title: "WhatsApp", link: "https://wa.me/+918096085857" },
  { img: "/insta.png", title: "Instagram", link: "https://www.instagram.com/shanmukha_penta/" },
  { img: "/facebook.png", title: "Facebook", link: "https://www.facebook.com/shanmukhap.penta/" },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const isMobileTablet = useMediaQuery("(max-width: 1023px)");
  const reduceMotion = useReducedMotion();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.contact || !form.subject || !form.message) {
      setStatus("⚠️ Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    const isEmail = emailPattern.test(form.contact);
    if (!isEmail && isNaN(form.contact)) {
      setStatus("⚠️ Please enter a valid email or phone number.");
      return;
    }

    setStatus("Sending...");

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.contact,
          subject: form.subject,
          message: form.message,
          time: new Date().toLocaleString(),
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setStatus("✅ Message sent successfully!");
          setForm({ name: "", contact: "", subject: "", message: "" });
        },
        (error) => {
          console.error("FAILED...", error);
          setStatus("❌ Failed to send. Try again later.");
        }
      );
  };

  if (isMobileTablet) {
    return (
      <section className="ed-page" id="contact">
        <div className="ed-wrap">
          <PageHeader
            role="Get in Touch"
            firstWord="Let's"
            restTitle="Connect"
            description="Whether it’s a new project, a collaboration, or just to say hi — tap the envelope to open the message sheet."
          />

          <div className="ed-contact-mobile-wrap">
            <div className="ed-contact-envelope-stage">
              <button
                type="button"
                className={`ed-contact-envelope${envelopeOpen ? " is-open" : ""}`}
                aria-expanded={envelopeOpen}
                aria-controls="mobile-contact-form"
                aria-label={envelopeOpen ? "Message envelope opened" : "Tap to open contact envelope"}
                onClick={() => setEnvelopeOpen(true)}
              >
                <span aria-hidden className="ed-contact-env-paper" />
                <span aria-hidden className="ed-contact-env-side ed-contact-env-left" />
                <span aria-hidden className="ed-contact-env-side ed-contact-env-right" />
                <span aria-hidden className="ed-contact-env-bottom" />

                <m.span
                  aria-hidden
                  className="ed-contact-env-flap"
                  style={{ transformOrigin: "top center" }}
                  animate={{
                    transform: envelopeOpen ? "rotateX(175deg)" : "rotateX(0deg)",
                  }}
                  transition={reduceMotion ? { duration: 0.1 } : { duration: 0.65, ease: EASE }}
                >
                  <span className="ed-contact-env-flap-shape" />
                </m.span>

                <m.span
                  aria-hidden
                  className="ed-contact-wax-seal"
                  animate={{
                    opacity: envelopeOpen ? 0 : 1,
                    scale: envelopeOpen ? 0.65 : 1,
                  }}
                  transition={reduceMotion ? { duration: 0.1 } : { duration: 0.35, ease: EASE }}
                >
                  S
                </m.span>

                {!envelopeOpen && (
                  <span className="ed-contact-env-prompt">
                    <MailOpen size={16} aria-hidden="true" />
                    <span>Tap to open envelope</span>
                  </span>
                )}
              </button>
            </div>

            <AnimatePresence initial={false}>
              {envelopeOpen && (
                <m.div
                  id="mobile-contact-form"
                  className="ed-contact-letter-card"
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 36, rotateX: 14, scale: 0.96, transformPerspective: 1000 }
                  }
                  animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 24, rotateX: 10, scale: 0.96 }
                  }
                  transition={reduceMotion ? { duration: 0.15 } : { delay: 0.15, duration: 0.55, ease: EASE }}
                >
                  <div className="ed-contact-letter-head">
                    <span className="ed-contact-letter-eyebrow">New Message · Direct Mail</span>
                    <button
                      type="button"
                      className="ed-contact-reset-btn"
                      aria-label="Fold envelope"
                      onClick={() => setEnvelopeOpen(false)}
                    >
                      <RotateCcw size={15} aria-hidden="true" />
                      <span>Fold</span>
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="ed-contact-form">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                    <input
                      type="text"
                      name="contact"
                      placeholder="Your Email or Phone"
                      value={form.contact}
                      onChange={handleChange}
                      required
                    />
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                    />
                    <textarea
                      name="message"
                      placeholder="Your Message..."
                      value={form.message}
                      onChange={handleChange}
                      rows="5"
                      required
                    />

                    <div className="ed-contact-submit-row">
                      <InkButton type="submit" label="Send Message" icon="right" />
                    </div>

                    {status && (
                      <p className="ed-contact-status" role="status">
                        {status}
                      </p>
                    )}
                  </form>
                </m.div>
              )}
            </AnimatePresence>

            <div className="ed-contact-links-panel">
              <span className="ed-contact-links-label">Or reach out directly</span>
              <div className="ed-contact-social-row">
                {QUICK_LINKS.map((item) => (
                  <a
                    key={item.title}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.title}
                    className="ed-contact-social-btn"
                  >
                    <img src={item.img} alt={item.title} className="ed-contact-social-img" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="contact-section">
      <motion.h1
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="contact-title"
      >
        Let’s Connect & Collaborate 🤝
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="contact-subtitle"
      >
        Whether it’s a new project, a collaboration, or just to say hi — I’d love to hear from you!
      </motion.p>

      <motion.div className="contact-links">
        {QUICK_LINKS.map((item, i) => (
          <motion.a
            key={i}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            whileHover={{ scale: 1.15, rotate: 5 }}
            transition={{ type: "spring", stiffness: 250 }}
          >
            <motion.img
              src={item.img}
              alt={item.title}
              className="social-icon"
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.a>
        ))}
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.9 }}
        className="contact-form"
      >
        <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
        <input type="text" name="contact" placeholder="Your Email or Phone" value={form.contact} onChange={handleChange} required />
        <input type="text" name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} required />
        <textarea name="message" placeholder="Your Message..." value={form.message} onChange={handleChange} rows="5" required />

        <motion.button type="submit" className="contact-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          🚀 Send Message
        </motion.button>

        {status && (
          <motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="contact-status"
          >
            {status}
          </motion.p>
        )}
      </motion.form>
    </section>
  );
}

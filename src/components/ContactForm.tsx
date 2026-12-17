import { useState, useRef, type FormEvent } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

const WEB3FORMS_KEY = "64701524-07cc-4555-901b-24a8ebc015d7";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus("sending");

    try {
      const formData = new FormData(formRef.current);
      const object = Object.fromEntries(formData);
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(object),
      });

      const result = await res.json();

      if (res.ok) {
        setStatus("success");
        formRef.current.reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        throw new Error(result?.message || "Failed");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <div className="formcard rv">
      <h3>Kirim pesan.</h3>
      <p>Punya proyek atau pertanyaan? Tulis di sini — biasanya saya balas dalam 24 jam.</p>

      <form ref={formRef} onSubmit={handleSubmit} className="form">
        <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
        {/* honeypot for bots */}
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ display: "none" }}
        />

        <div className="field__row">
          <div className="field">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              className="input"
            />
          </div>
          <div className="field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="input"
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            placeholder="Project inquiry"
            className="input"
          />
        </div>

        <div className="field">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder="Tell me about your project..."
            className="input"
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn--light btn--lg form__submit"
        >
          {status === "idle" && (
            <>
              Kirim <Send aria-hidden="true" />
            </>
          )}
          {status === "sending" && (
            <>
              Mengirim... <Loader2 className="spin" aria-hidden="true" />
            </>
          )}
          {status === "success" && (
            <>
              Terkirim! <CheckCircle2 aria-hidden="true" />
            </>
          )}
          {status === "error" && (
            <>
              Gagal, coba lagi <AlertCircle aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      <p
        className={`form__status ${status === "success" ? "form__status--ok" : status === "error" ? "form__status--err" : ""}`}
        role="status"
        aria-live="polite"
      >
        {status === "success" && "Pesan berhasil dikirim ke Gmail saya. Terima kasih!"}
        {status === "error" && "Terjadi kesalahan. Silakan coba lagi atau email langsung."}
      </p>
    </div>
  );
}

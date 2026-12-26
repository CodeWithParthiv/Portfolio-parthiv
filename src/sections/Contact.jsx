import { useState } from "react";
import Bot from "../components/Bot";

const FORM_URL = "https://formsubmit.co/ajax/parthibmajumdar83@gmail.com";
const field = "mt-1.5 w-full rounded-2xl border border-ink/10 bg-white px-4 py-3.5 transition-colors hover:border-blue/50 focus:border-blue";

const Contact = () => {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(FORM_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const result = await response.json();
      // FormSubmit answers 200 with success: "false" when it rejects a message
      if (!response.ok || String(result.success) !== "true") throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("Could not send message:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="wrap pt-10">
      <div className="rounded-[2rem] bg-[linear-gradient(125deg,#8CC4FF_0%,#CFE4FF_48%,#FFD8BF_100%)] px-5 py-14 sm:px-10 md:py-20">
        <svg viewBox="-90 -105 180 215" className="mx-auto w-28" aria-hidden="true"><Bot id="contact-bot" /></svg>
        <h2 data-reveal className="title mx-auto mt-4 max-w-[16ch] text-center">Have a role or a project in mind?</h2>
        <p data-reveal className="mx-auto mt-5 max-w-lg text-center text-lg text-ink/80">Tell me what you need. I read every message and reply myself.</p>
        <form onSubmit={handleSubmit} className="mx-auto mt-10 grid max-w-2xl gap-5 sm:grid-cols-2">
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <label className="font-medium">
            Your name
            <input type="text" name="name" autoComplete="name" required className={field} />
          </label>
          <label className="font-medium">
            Your email
            <input type="email" name="email" autoComplete="email" required className={field} />
          </label>
          <label className="font-medium sm:col-span-2">
            Your message
            <textarea name="message" rows="5" required className={`${field} resize-y`} />
          </label>
          <button type="submit" disabled={status === "sending"} className="btn-dark justify-self-center disabled:opacity-60 sm:col-span-2">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" className="min-h-[1.75rem] text-center sm:col-span-2">
            {status === "sent" && "Message sent. I will reply to your email."}
            {status === "error" && "The message was not sent. Check your connection and try again, or write to me on LinkedIn."}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;

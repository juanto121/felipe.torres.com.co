import { useState } from "react";

import { sendContact } from "../lib/api";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed || status === "sending") return;

    setStatus("sending");
    setError("");
    try {
      await sendContact({ message: trimmed });
      setStatus("sent");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <form className="chat__form" onSubmit={handleSubmit} noValidate>
      <div className="chat__row">
        <label htmlFor="contact-message" hidden>
          Your message
        </label>
        <input
          id="contact-message"
          className="chat__input"
          type="text"
          placeholder="Type here"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          autoComplete="off"
        />
        <button
          className="chat__send"
          type="submit"
          disabled={status === "sending" || !message.trim()}
        >
          {status === "sending" ? "Sending…" : "Send"}
        </button>
      </div>
      <p
        className={
          "chat__status" +
          (status === "sent" ? " chat__status--sent" : "") +
          (status === "error" ? " chat__status--error" : "")
        }
        role="status"
        aria-live="polite"
      >
        {status === "sent" && "Thanks — your message is on its way."}
        {status === "error" && error}
      </p>
    </form>
  );
}

import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section className="contact" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title" className="contact__title">
          Contact me
        </h2>
        <p className="contact__blurb">
          This chat box is randomly magical, there&rsquo;s 5% chance it will be
          sent to me as an instant message, 75% chance it will be answered by an
          LLM and 19.98% chance it will get to my inbox.
          <br />
          <span className="contact__secret">
            The remaining 0.02% is secret&hellip;
          </span>
        </p>
      </div>
      <div className="chat">
        <div className="chat__intro">
          <img
            className="chat__avatar"
            src="/tiles/felipecontact.png"
            alt="Felipe"
            width={44}
            height={44}
          />
          <p className="chat__prompt">Ask away!</p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

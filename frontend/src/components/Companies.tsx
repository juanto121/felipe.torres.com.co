import { companies } from "../data/companies";

export default function Companies() {
  return (
    <section className="companies" aria-labelledby="companies-title">
      <h2 id="companies-title" className="companies__title">
        Companies I&rsquo;ve worked with
      </h2>
      <ul className="companies__row">
        {companies.map((c) => (
          <li key={c.name} className="company">
            <a
              className={
                "company__link" + (c.chip ? " company__link--chip" : "")
              }
              href={c.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-describedby={`co-${c.name.replace(/\s+/g, "-")}`}
            >
              <img
                className="company__logo"
                src={c.logo}
                alt={c.name}
                loading="lazy"
              />
            </a>
            <span
              className="company__tip"
              role="tooltip"
              id={`co-${c.name.replace(/\s+/g, "-")}`}
            >
              {c.blurb}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

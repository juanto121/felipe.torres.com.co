export default function Hero() {
  return (
    <header className="hero">
      <div>
        <h1 className="hero__title">Punching keyboards for profit.</h1>
        <p className="hero__intro">
          Hey you! <strong>Felipe</strong> here.
          <br />
          I&rsquo;m a human who enjoys solving problems with code.
          <br />
          Software and art belong together and that moves my needle.
        </p>
      </div>
      <div className="hero__portrait">
        <img
          src="/portrait.png"
          width={375}
          height={329}
          alt="Portrait of Felipe Torres"
        />
      </div>
    </header>
  );
}

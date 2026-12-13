export default function Hero({ title, subtitle, ctaText, ctaHref, backgroundImage }) {
  return (
    <section
      id="hero"
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(11, 46, 85, 0.65), rgba(11, 46, 85, 0.65)), url("${backgroundImage}")`,
      }}
    >
      <div className="hero-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <a href={ctaHref} className="btn">
          {ctaText}
        </a>
      </div>
    </section>
  );
}

export default function NotFound() {
  return (
    <div className="shell" style={{ paddingBlock: "18vh" }}>
      <p style={{ fontFamily: "var(--mono)", color: "var(--gold)" }}>404</p>
      <h1 style={{ fontSize: "clamp(36px,6vw,84px)", marginBlock: 24 }}>
        Page not found.
      </h1>
      <a href="/" style={{ textDecoration: "underline" }}>
        Return to Rldcoin
      </a>
    </div>
  );
}

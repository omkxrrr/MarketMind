export default function ErrorPanel({ title, message }: { title: string; message: string }) {
  return (
    <section className="panel error-panel">
      <h2>{title}</h2>
      <p>{message}</p>
      <p className="muted">
        This product does not use mock market data. Configure a real provider in `.env` and retry.
      </p>
    </section>
  );
}

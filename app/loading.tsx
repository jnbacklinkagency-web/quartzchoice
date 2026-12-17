export default function Loading() {
  return (
    <div className="wrap" style={{ padding: "60px 22px" }} aria-busy="true" aria-label="Loading">
      <div className="skeleton" style={{ minHeight: 300, marginBottom: 22 }} />
      <div className="grid products">
        {[1, 2, 3, 4].map((i) => <div key={i} className="skeleton" />)}
      </div>
    </div>
  );
}

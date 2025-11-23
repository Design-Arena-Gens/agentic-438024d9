export default function HomePage() {
  return (
    <main className="page">
      <div className="card">
        <img src="/logo.svg" alt="Trade Day" className="logo" />
        <h1 className="brand">Trade Day</h1>
        <p className="tag">???????? ? ??????? ????</p>
        <a className="cta" href="#">??????</a>
      </div>
      <footer className="foot">? {new Date().getFullYear()} Trade Day</footer>
    </main>
  );
}

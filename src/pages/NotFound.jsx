export default function NotFound() {
  return (
    <main className="notfound">
      <div className="wrap">
        <span className="label">// error 404</span>
        <h1>Page not found</h1>
        <p>The page you're looking for doesn't exist or has moved.</p>
        <div className="cta">
          <a href="/" className="btn btn-p">Back to home</a>
          <a href="/#contact" className="btn btn-o">Contact us</a>
        </div>
      </div>
    </main>
  );
}

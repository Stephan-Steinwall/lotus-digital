import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="wrap section" style={{ minHeight: "60dvh" }}>
        <h1 style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}>This page doesn’t exist</h1>
        <p className="lead">The link may be old, or the address may have a typo.</p>
        <Link className="btn" href="/" style={{ marginTop: "2rem" }}>Back to the home page</Link>
      </main>
      <Footer />
    </>
  );
}

import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/globals.css";
import { useEffect } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
export default function App({ Component, pageProps }) {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  // 404 page has its own layout so we hide NavBar and Footer
  if (Component.getLayout) {
    return Component.getLayout(<Component {...pageProps} />);
  }

  return (
    <>
      <NavBar />
      <div class="container my-4" style={{ flex: 1 }}>
        <Component {...pageProps} />
      </div>
      <Footer />
    </>
  );
}

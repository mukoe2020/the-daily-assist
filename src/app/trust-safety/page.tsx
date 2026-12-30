import { Footer, Navbar } from "../../components/SiteChrome";
import TrustSafety from "./TrustSafety";

export default function TrustSafetyPage() {
  return (
    <>
      <Navbar activePage="trust-safety" />
      <main className="flex-1">
        <TrustSafety />
      </main>
      <Footer />
    </>
  );
}

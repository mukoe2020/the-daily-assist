import { Footer, Navbar } from "../../components/SiteChrome";
import HowItWorks from "./HowItWorks";

export default function HowItWorksPage() {
  return (
    <>
      <Navbar activePage="how-it-works" />
      <main className="flex-1">
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}

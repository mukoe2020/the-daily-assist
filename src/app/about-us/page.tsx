import { Footer, Navbar } from "../../components/SiteChrome";
import AboutHero from "./AboutHero";

export default function AboutUs() {
  return (
    <>
      <Navbar activePage="about-us" />
      <main className="flex-1">
        <AboutHero />
      </main>
      <Footer />
    </>
  );
}

import { Footer, Navbar } from "../../components/SiteChrome";
import ContactHero from "./ContactHero";
import ContactPage from "./ContactPage";

export default function Contact() {
  return (
    <>
      <Navbar activePage="contact" />
      <ContactHero />
      <ContactPage />
      <Footer />
    </>
  );
}

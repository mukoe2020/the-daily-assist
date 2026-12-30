import { Footer, Navbar } from "../../components/SiteChrome";
import Services from "./Services";

export default function ServicesPage() {
  return (
    <>
      <Navbar activePage="services" />
      <main className="flex-1">
        <Services />
      </main>
      <Footer />
    </>
  );
}

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollProgress from "./components/layout/ScrollProgress";
import BackToTop from "./components/layout/BackToTop";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Programs from "./components/sections/Programs";
import Faculty from "./components/sections/Faculty";
import Clinical from "./components/sections/Clinical";
import Admissions from "./components/sections/Admissions";
import News from "./components/sections/News";
import Testimonials from "./components/sections/Testimonials";

export default function App() {
  return (
    <div className="relative min-h-screen bg-background font-body text-text">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Faculty />
        <Clinical />
        <Admissions />
        <News />
        <Testimonials />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

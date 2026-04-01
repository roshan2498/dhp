import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Services from "@/components/Services";
import Statement from "@/components/Statement";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import About from "@/components/About";
import ResumeDownload from "@/components/ResumeDownload";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Services />
        <Statement />
        <Experience />
        <Skills />
        <About />
        <ResumeDownload />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

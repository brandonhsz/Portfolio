import About from "@/components/about/about";
import Contact from "@/components/contact/contact";
import Footer from "@/components/footer/footer";
import Header from "@/components/header/header";
import Home from "@/components/home/home";
import Navbar from "@/components/nav/NavList";
import ParticlesBackground from "@/components/particles/ParticlesBackground";
import Projects from "@/components/projects/Projects";

export default function Page() {
  return (
    <>
      <ParticlesBackground />
      <div className="bg-circle1" aria-hidden />
      <div className="bg-circle2" aria-hidden />
      <Header />
      <Navbar />
      <main>
        <Home />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

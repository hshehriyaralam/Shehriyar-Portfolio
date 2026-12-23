import Footer from "@/components/layout/footer";
import About from "@/components/sections/about";
import Career from "@/components/sections/career";
import Certifications from "@/components/sections/certifications";
import Education from "@/components/sections/education";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import SocialNetworks from "@/components/sections/socials";
import Testimonials from "@/components/sections/testimonials";

export default function Home() {
  return (
    <div className="w-full min-h-screen px-2 py-0 font-primary">
      <Hero   />
      <About />
      <Projects />
      <Career />
      <SocialNetworks />
      <Education />
      <Certifications />
      {/* <Testimonials /> */}
      <Footer />
    </div>
  );
}

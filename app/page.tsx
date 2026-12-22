import About from "@/components/sections/about";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import SocialNetworks from "@/components/sections/socials";

export default function Home() {
  return (
    <div  className="w-full min-h-screen px-2 py-0  ">
      <Hero   />
      <About />
      <Projects />
      <SocialNetworks />
    </div>
  );
}

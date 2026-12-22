import About from "@/components/sections/about";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";

export default function Home() {
  return (
    <div  className="w-full min-h-screen px-2 py-0  ">
      <Hero   />
      <About />
      <Projects />
    </div>
  );
}

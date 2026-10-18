import Hero from "@/components/hero/Hero";
import Facts from "@/components/sections/Facts";
import Work from "@/components/sections/Work";
import Pattern from "@/components/sections/Pattern";
import Experience from "@/components/sections/Experience";
import Thinking from "@/components/sections/Thinking";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Facts />
      <Work />
      <Pattern />
      <Experience />
      <Thinking />
      <Contact />
    </>
  );
}

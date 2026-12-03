import React, { useState, useSyncExternalStore } from "react";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Intro from "@/components/sections/Intro";
import Project from "@/components/sections/Project";
import Skill from "@/components/sections/Skill";
import Layout from "@/components/Layout";
import Marquee from "@/components/Marquee";
import Preloader from "@/components/Preloader";
import { prefersMotion } from "@/lib/gsap";

const subscribeNoop = () => () => {};

function Home() {
  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  const [booted] = useState(() =>
    typeof window !== "undefined" ? Boolean(sessionStorage.getItem("booted")) : false,
  );
  const showLoader = isClient && !booted && prefersMotion();

  return (
    <>
      {showLoader && <Preloader />}
      <Layout>
        <main>
          <section id="intro" aria-label="Introduction">
            <Intro />
          </section>
          <Marquee />
          <section id="about" aria-label="About Me">
            <About />
          </section>
          <section id="experience" aria-label="Work Experience">
            <Experience />
          </section>
          <section id="skills" aria-label="Technical Skills">
            <Skill />
          </section>
          <section id="projects" aria-label="Featured Projects">
            <Project />
          </section>
          <section id="contact" aria-label="Contact Information">
            <Contact />
          </section>
        </main>
      </Layout>
    </>
  );
}

export default Home;

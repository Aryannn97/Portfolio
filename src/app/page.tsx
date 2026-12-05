"use client";

import { ChatProvider } from "@/components/chat/ChatContext";
import { FloatingChat } from "@/components/chat/FloatingChat";
import { CommandPalette } from "@/components/CommandPalette";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Achievements } from "@/components/sections/Achievements";
import { TechWall } from "@/components/sections/TechWall";
import { Education } from "@/components/sections/Education";
import { Beyond } from "@/components/sections/Beyond";
import { Contact, Footer } from "@/components/sections/Contact";

export default function Home() {
  return (
    <ChatProvider>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Achievements />
        <TechWall />
        <Education />
        <Beyond />
        <Contact />
      </main>
      <Footer />
      <FloatingChat />
      <CommandPalette />
    </ChatProvider>
  );
}

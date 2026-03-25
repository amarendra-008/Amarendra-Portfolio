"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import LoadingScreen from "@/components/ui/LoadingScreen";
import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import Experience from "@/components/sections/Experience";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { TransitionProvider } from "@/context/TransitionContext";

// Cursor uses window/document — skip SSR entirely
const CustomCursor = dynamic(() => import("@/components/ui/Cursor"), {
  ssr: false,
});

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <TransitionProvider>
      <LoadingScreen onComplete={() => setLoaded(true)} />
      <CustomCursor />
      <Navbar visible={loaded} />

      <main>
        <Hero visible={loaded} />
        <Work />
        <Experience />
        <About />
        <Contact />
      </main>

      <Footer />
    </TransitionProvider>
  );
}

import { Sidebar } from "@/components/sidebar";
import { ScrollProgress } from "@/components/scroll-progress";
import { ScrollToTop } from "@/components/scroll-to-top";
import { LoadingScreen } from "@/components/loading-screen";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Resume } from "@/components/sections/resume";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <Sidebar />
      <main className="lg:pl-64 pt-14 lg:pt-0">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Resume />
        <Contact />
        <Footer />
      </main>
      <ScrollToTop />
    </>
  );
}

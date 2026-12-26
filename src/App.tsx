import { DotMatrixBackground } from './components/DotMatrixBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Metrics } from './components/Metrics';
import { Projects } from './components/Projects';
import { Freelance } from './components/Freelance';
import { Experience } from './components/Experience';
import { SkillsAndEducation } from './components/SkillsAndEducation';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 relative overflow-x-hidden">
      <DotMatrixBackground />
      <Navbar />
      <main>
        <Hero />
        <Metrics />
        <Projects />
        <Freelance />
        <Experience />
        <SkillsAndEducation />
      </main>
      <ContactFooter />
    </div>
  );
}

export default App;

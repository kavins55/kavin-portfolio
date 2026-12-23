import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import WorkShowcase from './components/WorkShowcase';
import DesignGallery from './components/DesignGallery';
import WebShowcase from './components/WebShowcase';
import WorkflowTimeline from './components/WorkflowTimeline';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';
import Spotlight from './components/Spotlight';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <Spotlight />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <WorkShowcase onOpenProject={setSelectedProject} />
        <DesignGallery />
        <WebShowcase />
        <WorkflowTimeline />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

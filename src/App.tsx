/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Contact from './components/Contact';
import ProjectModal from './components/ProjectModal';
import { Toaster } from 'sonner';
import { useState } from 'react';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="bg-[#030712] min-h-screen selection:bg-cyan-500 selection:text-black">
      <Toaster position="top-center" expand={false} richColors />
      <ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Navbar onHireMe={() => setIsModalOpen(true)} />
      <Hero />
      <div id="expertise">
        <Skills />
      </div>
      <Contact onStartProject={() => setIsModalOpen(true)} />
    </main>
  );
}


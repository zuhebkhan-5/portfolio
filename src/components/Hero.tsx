import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useEffect } from 'react';

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const dx = useSpring(mouseX, springConfig);
  const dy = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const spotlightBg = useTransform(
    [dx, dy],
    ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(34, 211, 238, 0.15), transparent 80%)`
  );

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#030712] text-white px-4 pt-32 pb-40">
      {/* Interactive Spotlight */}
      <motion.div 
        className="absolute inset-0 pointer-events-none z-0"
        style={{ background: spotlightBg }}
      />

      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-[10%] w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -5, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[15%] right-[10%] w-80 h-80 bg-indigo-500/10 blur-[120px] rounded-full" 
        />
      </div>

      <div className="relative z-10 text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs font-bold uppercase tracking-[0.2em]"
        >
          <Sparkles size={14} />
          <span>Designing the Future</span>
        </motion.div>

        <div className="relative mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[14vw] md:text-[11vw] font-black leading-[0.8] tracking-tighter uppercase"
          >
            ZUHEB <br />
            <span className="relative inline-block">
              KHAN
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.8, duration: 1 }}
                className="absolute -bottom-2 left-0 h-2 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full"
              />
            </span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-2xl text-slate-400 font-light max-w-3xl mx-auto mb-16 leading-relaxed"
        >
          I create <span className="text-white font-medium">immersive digital products</span> that bridge the gap between 
          human emotion and technical excellence. Specialized in UI/UX and High-Performance Web Apps.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          <motion.a 
            href="#expertise" 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-10 py-5 bg-cyan-500 text-black font-black rounded-2xl overflow-hidden transition-all shadow-[0_0_30px_rgba(34,211,238,0.3)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              EXPLORE WORK <ArrowRight size={20} />
            </span>
          </motion.a>
          <motion.a 
            href="#contact" 
            whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
            className="px-10 py-5 border-2 border-slate-800 rounded-2xl font-black text-slate-300 transition-all hover:border-cyan-500/50 hover:text-white"
          >
            LET'S TALK
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <div className="w-6 h-10 border-2 border-slate-800 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-cyan-500 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}


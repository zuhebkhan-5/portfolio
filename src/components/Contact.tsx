import { motion } from 'motion/react';
import { Mail, Phone, Instagram, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';

interface ContactProps {
  onStartProject: () => void;
}

export default function Contact({ onStartProject }: ContactProps) {
  return (
    <section id="contact" className="py-24 bg-[#030712] text-white px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-cyan-500 font-mono text-sm uppercase tracking-widest mb-4 block"
            >
              Get in Touch
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-bold tracking-tighter mb-8"
            >
              Let's create <br />
              <span className="text-slate-500 italic">something great.</span>
            </motion.h2>
            
            <div className="space-y-6 mb-12">
              <motion.a 
                href="mailto:zuhebkhan2803@gmail.com"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-6 group"
              >
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-cyan-500 transition-colors">
                  <Mail size={24} className="group-hover:text-black transition-colors" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Email</p>
                  <p className="text-xl font-medium">zuhebkhan2803@gmail.com</p>
                </div>
              </motion.a>

              <motion.a 
                href="tel:8766648139"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-6 group"
              >
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-cyan-500 transition-colors">
                  <Phone size={24} className="group-hover:text-black transition-colors" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Phone</p>
                  <p className="text-xl font-medium">8766648139</p>
                </div>
              </motion.a>
            </div>

            <div className="flex gap-4">
              {[Twitter, Linkedin, Instagram].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-cyan-500 hover:text-black hover:border-cyan-500 transition-all"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 rounded-[40px] p-12 flex flex-col justify-between overflow-hidden group border border-white/5"
          >
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/contact/1000/1000')] bg-cover bg-center opacity-10 group-hover:scale-110 transition-transform duration-700" />
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4">Have a specific idea?</h3>
              <p className="text-slate-400 font-light">I'm currently accepting new projects and collaborations. Drop me a line and let's discuss your vision.</p>
            </div>

            <button 
              onClick={onStartProject}
              className="relative z-10 self-start flex items-center gap-2 px-8 py-4 bg-cyan-500 text-black font-bold rounded-full hover:bg-cyan-400 transition-colors shadow-[0_0_20px_rgba(34,211,238,0.3)]"
            >
              Start a Project <ArrowUpRight size={20} />
            </button>
          </motion.div>
        </div>

        <footer className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-500 text-sm">© 2026 Zuheb Khan. All rights reserved.</p>
          <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </footer>
      </div>
    </section>
  );
}


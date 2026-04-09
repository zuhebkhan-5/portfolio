import { motion } from 'motion/react';
import { Code2, Palette, Layout, Smartphone, Database, Globe } from 'lucide-react';

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Code2 className="text-cyan-500" />,
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"]
  },
  {
    title: "UI/UX Design",
    icon: <Palette className="text-cyan-500" />,
    skills: ["Figma", "Adobe XD", "Prototyping", "Design Systems", "Typography"]
  },
  {
    title: "App Design",
    icon: <Smartphone className="text-cyan-500" />,
    skills: ["React Native", "iOS Design", "Android Design", "Material UI", "Human Interface"]
  },
  {
    title: "Backend & Tools",
    icon: <Database className="text-cyan-500" />,
    skills: ["Node.js", "Firebase", "PostgreSQL", "Git", "Vercel"]
  }
];

export default function Skills() {
  return (
    <section className="py-24 bg-[#030712] text-white px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-cyan-500 font-mono text-sm uppercase tracking-widest mb-4 block"
            >
              Expertise
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold tracking-tight mb-8"
            >
              Technical <br />
              <span className="text-slate-500">Proficiency.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-slate-400 font-light leading-relaxed mb-8"
            >
              I bridge the gap between design and development, ensuring that every pixel is perfectly placed and every interaction is fluid.
            </motion.p>
            <div className="flex items-center gap-4 p-6 bg-white/5 rounded-2xl border border-white/10">
              <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center">
                <Globe className="text-cyan-500" size={24} />
              </div>
              <div>
                <h4 className="font-bold">Global Standards</h4>
                <p className="text-xs text-slate-500">Following industry best practices</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-slate-900/50 rounded-3xl border border-white/5 hover:bg-slate-900 transition-colors group"
              >
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map(skill => (
                    <span key={skill} className="text-sm text-slate-500 hover:text-white transition-colors cursor-default">
                      {skill} •
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


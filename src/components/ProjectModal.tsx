import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { X, Send, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

interface ProjectFormData {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  description: string;
}

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ isOpen, onClose }: ProjectModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<ProjectFormData>({
    defaultValues: {
      budget: "10000"
    }
  });

  const watchBudget = watch("budget");

  const onSubmit = async (data: ProjectFormData) => {
    setIsSubmitting(true);
    const sheetsUrl = import.meta.env.VITE_GOOGLE_SHEETS_URL;

    if (!sheetsUrl) {
      // Simulate success if URL is not provided, but show warning
      console.warn("VITE_GOOGLE_SHEETS_URL is not set. Simulating submission.");
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success("Project inquiry sent! (Simulated)");
      setIsSubmitting(false);
      onClose();
      reset();
      return;
    }

    try {
      // Google Apps Script expects a POST request with form data or JSON
      const response = await fetch(sheetsUrl, {
        method: 'POST',
        mode: 'no-cors', // Required for Google Apps Script Web App
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          timestamp: new Date().toISOString(),
        }),
      });

      toast.success("Your project inquiry has been sent successfully!");
      onClose();
      reset();
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Failed to send inquiry. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl"
          >
            <div className="p-8 md:p-12">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-3xl font-bold mb-2">Start a Project</h2>
                  <p className="text-slate-400">Tell me about your vision and let's make it real.</p>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-cyan-500">Full Name</label>
                    <input
                      {...register("name", { required: "Name is required" })}
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-500 outline-none transition-colors"
                    />
                    {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-cyan-500">Email Address</label>
                    <input
                      {...register("email", { 
                        required: "Email is required",
                        pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                      })}
                      placeholder="john@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-500 outline-none transition-colors"
                    />
                    {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-cyan-500">Project Type</label>
                    <input
                      {...register("projectType", { required: "Please specify project type" })}
                      placeholder="e.g. Web App, Branding, UI/UX"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-500 outline-none transition-colors"
                    />
                    {errors.projectType && <p className="text-red-500 text-xs">{errors.projectType.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-cyan-500">Estimated Budget</label>
                    <input
                      {...register("budget", { required: "Budget is required" })}
                      placeholder="e.g. $5,000 - $10,000"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-500 outline-none transition-colors"
                    />
                    {errors.budget && <p className="text-red-500 text-xs">{errors.budget.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-cyan-500">Project Description</label>
                  <textarea
                    {...register("description", { required: "Please describe your project" })}
                    placeholder="Tell me about your project goals, target audience, and any specific features you need..."
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-cyan-500 outline-none transition-colors resize-none"
                  />
                  {errors.description && <p className="text-red-500 text-xs">{errors.description.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-cyan-500 text-black font-black rounded-2xl flex items-center justify-center gap-2 hover:bg-cyan-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      SENDING...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      SEND INQUIRY
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

import { Slide } from "@/data/slides";
import { motion } from "framer-motion";
import { Code2, Database, Cpu, Layers, Settings, Globe, Server, Braces } from "lucide-react";
import { SlideLayout } from "@/components/ui/SlideLayout";

interface TechSlideProps {
  slide: Slide;
}

// Map categories to specific icons
const categoryIcons: Record<string, React.ElementType> = {
  "Frontend": Globe,
  "Backend": Server,
  "AI & Processing": Cpu,
  "Database": Database,
  "Core Engine": Layers,
  "DevOps": Settings,
};

// --- Shared Background ---
const AmbientBackground = () => (
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute -top-[20%] right-[10%] w-[60vw] h-[60vw] bg-secondary/10 rounded-full blur-[120px] mix-blend-multiply opacity-50 animate-pulse-glow" />
    <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-primary/5 rounded-full blur-[100px] mix-blend-multiply opacity-40" />
    <div className="absolute inset-0 opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat brightness-100 contrast-150" />
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
  </div>
);

export const TechSlide = ({ slide }: TechSlideProps) => {
  return (
    <SlideLayout 
      centerContent 
      className="overflow-hidden font-display selection:bg-secondary/30 relative w-full h-full max-w-none"
    >

      {/* --- Corner Images --- */}
      <motion.img
        initial={{ opacity: 0, x: -50, rotate: -10 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        src="/figs/Pasted image (5).png"
        alt="Left Decor"
        className="absolute bottom-8 left-8 w-16 md:w-28 object-contain z-0 pointer-events-none drop-shadow-xl opacity-80"
      />

      <motion.img
        initial={{ opacity: 0, x: 50, rotate: 10 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
        src="/figs/Pasted image (4).png"
        alt="Right Decor"
        className="absolute bottom-8 right-8 w-40 md:w-72 object-contain z-0 pointer-events-none drop-shadow-2xl opacity-80"
      />

      {/* --- Main Content --- */}
      <div className="max-w-7xl mx-auto w-full relative z-20 px-8 h-full flex flex-col justify-center">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/50 backdrop-blur-md border border-white/60 mb-6 shadow-sm">
            <Braces className="w-4 h-4 text-secondary" />
            <span className="text-sm font-bold text-primary/70 uppercase tracking-wide">Infrastructure & Tools</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 font-display text-primary">
            {slide.title}
          </h1>
          <p className="text-xl text-secondary font-medium">
            Built with modern, scalable technologies
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {slide.techStack?.map((tech, index) => {
            const Icon = categoryIcons[tech.category] || Code2;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="h-full"
              >
                <div className="group relative h-full p-8 bg-white/40 backdrop-blur-md rounded-[2rem] border border-white/60 shadow-sm hover:shadow-xl hover:bg-white/60 hover:border-white transition-all duration-300 flex flex-col items-start overflow-hidden">
                  
                  {/* Card Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Icon Badge */}
                  <div className="relative mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/80 border border-white shadow-sm flex items-center justify-center group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-secondary" />
                    </div>
                  </div>

                  {/* Category Title */}
                  <h3 className="relative text-xl font-bold font-display mb-4 text-primary group-hover:text-primary/80 transition-colors">
                    {tech.category}
                  </h3>

                  {/* Tech Items Pills */}
                  <div className="relative flex flex-wrap gap-2 mt-auto">
                    {tech.items.split(', ').map((item, i) => (
                      <span 
                        key={i} 
                        className="px-3 py-1.5 rounded-lg text-sm font-semibold bg-white/50 border border-white/50 text-primary/70 shadow-sm group-hover:bg-white group-hover:text-primary transition-all duration-300 cursor-default"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Decorative corner blur inside card */}
                  <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-secondary/10 rounded-full blur-2xl group-hover:bg-secondary/20 transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
};
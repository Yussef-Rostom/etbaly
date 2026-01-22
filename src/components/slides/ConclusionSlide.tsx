import { Slide } from "@/data/slides";
import { motion } from "framer-motion";
import { CheckCircle2, Flag } from "lucide-react";
import { SlideLayout } from "@/components/ui/SlideLayout";

interface ConclusionSlideProps {
  slide: Slide;
}

// --- Shared Background ---
const AmbientBackground = () => (
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute -top-[20%] right-[10%] w-[60vw] h-[60vw] bg-secondary/10 rounded-full blur-[120px] mix-blend-multiply opacity-50 animate-pulse-glow" />
    <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-primary/5 rounded-full blur-[100px] mix-blend-multiply opacity-40" />
    <div className="absolute inset-0 opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat brightness-100 contrast-150" />
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
  </div>
);

export const ConclusionSlide = ({ slide }: ConclusionSlideProps) => {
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

      <div className="max-w-4xl mx-auto w-full text-center relative z-20 px-8 h-full flex flex-col justify-center">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full border border-white/60 bg-white/40 backdrop-blur-md shadow-sm">
            <Flag className="w-4 h-4 text-secondary" />
            <span className="text-sm font-bold tracking-wide uppercase text-primary/80">Project Complete</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 font-display text-primary tracking-tight">
            {slide.title}
          </h1>
          
          {slide.subtitle && (
             <p className="text-xl text-secondary font-medium">{slide.subtitle}</p>
          )}
        </motion.div>

        {/* Content Bullets */}
        {slide.bullets ? (
          <div className="space-y-5 max-w-3xl mx-auto w-full">
            {slide.bullets.map((bullet, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + 0.15 * index }}
              >
                <div className="group flex items-center gap-6 px-8 py-6 text-left bg-white/40 backdrop-blur-md rounded-2xl border border-white/60 shadow-sm hover:shadow-lg hover:bg-white/60 hover:border-white transition-all duration-300">
                  <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-white/80 border border-white flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="w-6 h-6 text-secondary" />
                  </div>
                  <p className="text-xl md:text-2xl font-medium text-primary/80 leading-snug">
                    {bullet}
                  </p>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="pt-12"
            >
              <h2 className="text-4xl font-display font-medium text-primary/30 tracking-widest uppercase">
                Thank You
              </h2>
            </motion.div>

          </div>
        ) : (
          /* Fallback for Generic/Q&A if needed */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative"
          >
             <p className="text-3xl md:text-4xl font-light text-primary/60">
              Questions?
            </p>
          </motion.div>
        )}
      </div>
    </SlideLayout>
  );
};
import { Slide } from "@/data/slides";
import { motion } from "framer-motion";
import { MessageCircleQuestion, Sparkles } from "lucide-react";
import { SlideLayout } from "@/components/ui/SlideLayout";

interface QnASlideProps {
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

export const QnASlide = ({ slide }: QnASlideProps) => {
  return (
    <SlideLayout 
      centerContent 
      className="overflow-hidden font-display selection:bg-secondary/30 relative w-full h-full max-w-none items-center justify-center flex flex-col"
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
      <div className="relative z-20 text-center max-w-4xl mx-auto px-6">
        
        {/* Animated Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-10 inline-block relative"
        >
          {/* Glow effect behind icon */}
          <div className="absolute inset-0 bg-secondary/20 rounded-full blur-2xl animate-pulse" />
          
          <div className="w-24 h-24 rounded-[2rem] bg-white/50 backdrop-blur-md border border-white/60 shadow-xl flex items-center justify-center relative z-10">
            <MessageCircleQuestion className="w-10 h-10 text-secondary" />
          </div>
          
          {/* Floating Sparkle */}
          <motion.div 
            animate={{ y: [0, -5, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-2 -right-2 bg-white rounded-full p-1.5 shadow-sm border border-slate-100 z-20"
          >
            <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-7xl font-bold mb-6 font-display text-primary tracking-tight"
        >
          {slide.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-2xl md:text-3xl text-secondary font-medium mb-16"
        >
          {slide.subtitle}
        </motion.p>

        {/* Team Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="inline-block px-12 py-8 rounded-3xl bg-white/40 backdrop-blur-md border border-white/60 shadow-sm hover:shadow-lg hover:bg-white/50 transition-all duration-500 group">
            <p className="text-sm font-bold text-primary/40 uppercase tracking-widest mb-3">
              Presented by
            </p>
            <p className="text-xl md:text-2xl font-bold text-primary group-hover:text-secondary transition-colors">
              Youssef, Basmala, Basmala, Nada, Shahd
            </p>
          </div>
        </motion.div>

      </div>
    </SlideLayout>
  );
};
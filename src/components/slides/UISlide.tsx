import { Slide } from "@/data/slides";
import { motion } from "framer-motion";
import { Smartphone } from "lucide-react";
import { SlideLayout } from "@/components/ui/SlideLayout";

interface UISlideProps {
  slide: Slide;
}

export const UISlide = ({ slide }: UISlideProps) => {
  // Access mobile visual dynamically, or fallback to a placeholder
  const mobileImage = (slide as any).mobileVisual || "/figs/mobile-placeholder.png";

  return (
    <SlideLayout 
      centerContent 
      className="overflow-hidden font-display selection:bg-secondary/30 relative w-full h-full max-w-none"
    >

      {/* 1. Left Corner Image */}
      <motion.img
        initial={{ opacity: 0, x: -50, rotate: -10 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        src="/figs/Pasted image (5).png"
        alt="Left Decor"
        className="absolute bottom-8 left-8 w-16 md:w-28 object-contain z-0 pointer-events-none drop-shadow-xl opacity-80"
      />

      {/* 2. Right Corner Image */}
      <motion.img
        initial={{ opacity: 0, x: 50, rotate: 10 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
        src="/figs/Pasted image (4).png"
        alt="Right Decor"
        className="absolute bottom-8 right-8 w-40 md:w-72 object-contain z-0 pointer-events-none drop-shadow-2xl opacity-80"
      />

      {/* Main Container: max-w-7xl for tighter centering, h-full + justify-center for vertical alignment */}
      <div className="max-w-7xl mx-auto w-full relative z-20 px-8 h-full flex flex-col justify-center">
        
        {/* --- Header --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center" // Reduced margin from mb-12
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/50 backdrop-blur-md border border-white/60 mb-6 shadow-sm">
            <Smartphone className="w-4 h-4 text-secondary" />
            <span className="text-sm font-bold text-primary/70 uppercase tracking-wide">Cross-Platform Experience</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 font-display text-primary">
            {slide.title}
          </h1>
          {slide.subtitle && (
            <p className="text-2xl text-secondary font-medium">
              {slide.subtitle}
            </p>
          )}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* --- Main Desktop View (Web Image) --- */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-8 relative flex justify-center"
          >
            {/* Desktop Container */}
            <div className="relative w-full rounded-2xl border border-white/60 bg-white/40 backdrop-blur-xl shadow-2xl overflow-hidden aspect-video group">
              
              {/* Browser Toolbar */}
              <div className="absolute top-0 left-0 right-0 h-10 bg-white/80 border-b border-white/40 flex items-center px-4 gap-2 z-20 backdrop-blur-sm">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                </div>
                <div className="ml-4 flex-1 max-w-md h-6 bg-slate-100/50 rounded-md border border-white/50 flex items-center px-3 text-xs text-slate-400 truncate">
                  etbaly.com/dashboard
                </div>
              </div>

              {/* IMAGE: Desktop */}
              <div className="w-full h-full pt-10 bg-white">
                <img 
                  src={slide.visual} 
                  alt="Desktop View" 
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* --- Mobile View (Phone Image) --- */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start lg:-ml-12 relative z-30 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative w-[220px] lg:w-[260px] pointer-events-auto"
            >
              {/* Mobile Container (Taller) */}
              <div className="relative rounded-[2.5rem] border-[8px] border-slate-800 bg-slate-900 shadow-2xl overflow-hidden aspect-[9/22]">
                {/* Notch */}
                <div className="absolute top-0 left-0 right-0 h-6 bg-slate-800 z-20 flex justify-center">
                  <div className="w-1/3 h-4 bg-black rounded-b-xl" />
                </div>

                {/* IMAGE: Mobile */}
                <div className="w-full h-full bg-white">
                   <img 
                    src={mobileImage} 
                    alt="Mobile View"
                    className="w-full h-full object-cover object-top"
                   />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* --- Feature Highlights Grid --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4" // Reduced margin from mt-16
        >
          {slide.bullets?.map((bullet, index) => (
            <div
              key={index}
              className="px-6 py-4 text-center bg-white/60 backdrop-blur-sm rounded-xl shadow-sm border border-white/60 hover:border-secondary/30 transition-colors"
            >
              <p className="text-sm font-semibold text-primary/80">{bullet}</p>
            </div>
          ))}
        </motion.div>

      </div>
    </SlideLayout>
  );
};
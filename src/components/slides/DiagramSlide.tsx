import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Slide } from "@/data/slides";
import { motion, AnimatePresence } from "framer-motion";
import { FileImage, MoreHorizontal, X, ZoomIn } from "lucide-react";
import { SlideLayout } from "@/components/ui/SlideLayout";

interface DiagramSlideProps {
  slide: Slide;
}


export const DiagramSlide = ({ slide }: DiagramSlideProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  // Check if there is a visual
  const isImage = Boolean(slide.visual && slide.visual.length > 0);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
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

        <div className="max-w-[1600px] mx-auto w-full relative z-20 px-8 h-full flex flex-col justify-center">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center h-full max-h-[85vh]">
            
            {/* --- LEFT: The Visual Frame --- */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-8 h-full flex flex-col justify-center"
            >
              <div className="relative rounded-[2rem] border border-white/60 bg-white/40 backdrop-blur-xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col w-full h-[500px]">
                
                {/* Window Header */}
                <div className="h-14 bg-white/40 border-b border-white/40 flex items-center justify-between px-6 flex-shrink-0">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                    <div className="w-3 h-3 rounded-full bg-green-400/80" />
                  </div>
                  <div className="text-xs font-bold text-primary/40 uppercase tracking-widest">
                    System Diagram Viewer
                  </div>
                  <MoreHorizontal className="w-5 h-5 text-primary/40" />
                </div>

                {/* Main Visual Content */}
                <div className="relative flex-1 bg-white/20 p-4 flex items-center justify-center overflow-hidden group">
                  
                  <div className="absolute inset-0 opacity-[0.05]"
                    style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}
                  />

                  {isImage ? (
                    <div 
                      className="relative w-full h-full z-10 flex items-center justify-center cursor-zoom-in pointer-events-auto"
                      onClick={() => setIsModalOpen(true)}
                    >
                      <motion.img 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        src={slide.visual} 
                        alt="Diagram" 
                        className="w-full h-full object-contain drop-shadow-lg transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                      
                      {/* Hover Action Badge */}
                      <div className="absolute bottom-6 right-6 px-4 py-2 bg-black/80 text-white text-sm font-bold rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 z-20 pointer-events-none">
                        <ZoomIn className="w-4 h-4" />
                        <span>Click to Expand</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center relative z-10 p-12 rounded-3xl border-2 border-dashed border-primary/10 bg-white/30 cursor-default">
                      <div className="w-24 h-24 rounded-full bg-white/80 border border-white flex items-center justify-center mx-auto mb-6 shadow-sm">
                        <FileImage className="w-10 h-10 text-secondary" />
                      </div>
                      <p className="text-xl md:text-2xl font-bold text-primary mb-2 break-words max-w-md mx-auto">
                        {slide.visual}
                      </p>
                      <p className="text-sm text-muted-foreground uppercase tracking-widest font-bold">
                        Visual Asset Placeholder
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* --- RIGHT: Content/Points --- */}
            <div className="lg:col-span-4 flex flex-col justify-center h-full pb-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-8"
              >
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary leading-tight">
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <p className="text-xl text-secondary font-medium">
                    {slide.subtitle}
                  </p>
                )}
              </motion.div>

              <div className="space-y-4">
                {slide.bullets?.map((bullet, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + 0.1 * index }}
                  >
                    <div className="group flex items-start gap-4 p-5 bg-white/60 backdrop-blur-md rounded-2xl border border-white/60 shadow-sm hover:bg-white/80 hover:shadow-md transition-all duration-300">
                      <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-secondary group-hover:text-white transition-colors">
                        <div className="w-2 h-2 rounded-full bg-secondary group-hover:bg-white" />
                      </div>
                      <p className="text-lg text-primary/90 font-medium leading-relaxed group-hover:text-primary transition-colors">
                        {bullet}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </SlideLayout>

      {/* MODAL OVERLAY */}
      {mounted && createPortal(
        <AnimatePresence>
          {isModalOpen && isImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              // UPDATE: Changed background to White + Backdrop Blur
              className="fixed inset-0 z-[100000] bg-white/95 backdrop-blur-xl flex items-center justify-center p-8 cursor-zoom-out overflow-hidden"
              onClick={() => setIsModalOpen(false)}
            >

              {/* Close Button - Updated colors for light background */}
              <button 
                 className="absolute top-6 right-6 p-3 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-full transition-colors z-50 group cursor-pointer shadow-sm border border-slate-200"
                 onClick={(e) => {
                   e.stopPropagation();
                   setIsModalOpen(false);
                 }}
              >
                 <X className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </button>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative max-w-7xl w-full max-h-full p-4 rounded-3xl overflow-hidden z-10 flex items-center justify-center h-full pointer-events-none"
              >
                <img 
                   src={slide.visual} 
                   alt={slide.title} 
                   className="w-auto h-auto max-w-full max-h-full object-contain rounded-2xl drop-shadow-2xl pointer-events-auto"
                   onClick={(e) => e.stopPropagation()}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};
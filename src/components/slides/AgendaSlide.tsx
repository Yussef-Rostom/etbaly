import { Slide, slides } from "@/data/slides";
import { motion, Variants } from "framer-motion";
import { SlideLayout } from "@/components/ui/SlideLayout";
import { cn } from "@/lib/utils";

interface AgendaSlideProps {
  slide: Slide;
}

// --- Animation Variants ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  },
};

export const AgendaSlide = ({ slide }: AgendaSlideProps) => {
  return (
    <SlideLayout
      slideId={slide.id}
      totalSlides={slides.length}
      className="relative overflow-hidden font-display w-full h-full max-w-none"
    >

      {/* Left Corner Image */}
      <motion.img
        // Animate from left (-50px) and fade in
        initial={{ opacity: 0, x: -50, rotate: -10 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        src="/figs/Pasted image (5).png" 
        alt="Left Decor"
        className="absolute bottom-[10%] left-[5%] w-12 md:w-20 object-contain z-10 pointer-events-none drop-shadow-xl"
      />

      {/* Right Corner Image */}
      <motion.img
        // Animate from right (50px) and fade in
        initial={{ opacity: 0, x: 50, rotate: 10 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
        src="/figs/Pasted image (4).png" 
        alt="Right Decor"
        className="absolute bottom-[8%] right-[2%] w-32 md:w-48 object-contain z-10 pointer-events-none drop-shadow-2xl"
      />

      {/* --- Main Content --- */}
      <div className="w-full h-full relative z-20 flex flex-col justify-center px-6 md:px-12 max-w-none">
        
        {/* --- Title Section --- */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 md:mb-24 text-center max-w-6xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6 tracking-tight leading-tight">
            {slide.title}
          </h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-1.5 w-24 bg-gradient-to-r from-secondary to-secondary/20 mx-auto rounded-full" 
          />
        </motion.div>

        {/* --- Agenda Grid --- */}
        <motion.ul
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full px-4"
        >
          {slide.agendaItems?.map((item, index) => (
            <motion.li
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group h-full"
            >
              <div className={cn(
                "h-full p-8 rounded-[2rem] border border-white/60 bg-white/40 backdrop-blur-xl",
                "shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)]",
                "hover:bg-white/60 hover:border-white/80 transition-all duration-500",
                "flex flex-col gap-6 relative overflow-hidden"
              )}>
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/0 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="w-14 h-14 rounded-2xl bg-white/80 shadow-sm border border-white flex items-center justify-center group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 relative z-10">
                  <span className="text-2xl font-bold text-secondary">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                </div>

                <span className="text-2xl font-medium text-primary/80 group-hover:text-primary transition-colors relative z-10 leading-snug tracking-tight">
                  {item}
                </span>

                <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-secondary/5 blur-2xl group-hover:bg-secondary/15 transition-colors duration-500" />
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </SlideLayout>
  );
};
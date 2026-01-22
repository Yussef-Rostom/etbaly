import { Slide } from "@/data/slides";
import { motion } from "framer-motion";
import { SlideLayout } from "@/components/ui/SlideLayout";

interface WorkflowSlideProps {
  slide: Slide;
}

export const WorkflowSlide = ({ slide }: WorkflowSlideProps) => {
  return (
    <SlideLayout 
      centerContent 
      className="overflow-hidden font-display selection:bg-secondary/30 relative w-full h-full max-w-none"
    >

      <div className="max-w-5xl mx-auto w-full px-6 relative z-10">
        
        {/* --- Header --- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4 font-display text-primary tracking-tight">
            {slide.title}
          </h1>
          {slide.subtitle && (
            <p className="text-xl md:text-2xl text-secondary font-medium tracking-wide">
              {slide.subtitle}
            </p>
          )}
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-1.5 w-24 bg-secondary/30 mx-auto rounded-full mt-6" 
          />
        </motion.div>

        {/* --- Vertical Workflow Timeline --- */}
        <div className="relative">
          
          {/* Vertical Connecting Line */}
          <div className="absolute left-8 top-6 bottom-6 w-1 bg-gradient-to-b from-secondary/10 via-secondary/40 to-secondary/10 rounded-full hidden md:block" />

          <div className="space-y-8">
            {slide.bullets?.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + (index * 0.15) }}
                className="relative flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-10 group"
              >
                
                {/* Number Node */}
                <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-2xl bg-white border-2 border-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 bg-secondary/10 rounded-2xl blur-md -z-10" />
                  <span className="text-2xl font-bold text-secondary font-display">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                </div>
                
                {/* Content Card */}
                <div className="flex-1 w-full">
                  <div className="p-6 md:p-8 rounded-3xl bg-white/50 backdrop-blur-md border border-white/60 shadow-sm hover:shadow-md hover:border-secondary/30 transition-all duration-300">
                    <p className="text-xl font-medium text-primary/90 leading-relaxed">
                      {step}
                    </p>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};
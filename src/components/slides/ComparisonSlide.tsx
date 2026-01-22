import { Slide } from "@/data/slides";
import { motion } from "framer-motion";
import { XCircle } from "lucide-react";
import { SlideLayout } from "@/components/ui/SlideLayout";
import { cn } from "@/lib/utils";

interface ComparisonSlideProps {
  slide: Slide;
}

export const ComparisonSlide = ({ slide }: ComparisonSlideProps) => {
  const isSplitLayout = !!slide.visual;

  return (
    <SlideLayout
      centerContent
      className="overflow-hidden font-display selection:bg-secondary/30 relative w-full h-full max-w-none"
    >

      {/* 2. Left Corner Image (Entrance Animation Only) */}
      <motion.img
        initial={{ opacity: 0, x: -50, rotate: -10 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        src="/figs/Pasted image (6).png"
        alt="Left Decor"
        className="absolute bottom-[2%] left-[2%] w-12 md:w-24 object-contain z-10 pointer-events-none drop-shadow-xl"
      />

      <div className={`w-full relative z-20 h-full flex flex-col justify-center px-8 ${isSplitLayout ? 'max-w-none' : 'max-w-6xl mx-auto'}`}>

        <div className={isSplitLayout ? "grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-[1600px] mx-auto w-full" : "block"}>

          {/* --- Content Column (Title + Comparison Cards) --- */}
          <div className={isSplitLayout ? "lg:col-span-7" : "w-full"}>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`mb-12 ${isSplitLayout ? 'text-left' : 'text-center'}`}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4 font-display text-primary">
                {slide.title}
              </h1>
              {slide.subtitle && (
                <p className="text-xl text-secondary font-medium tracking-wide">
                  {slide.subtitle}
                </p>
              )}
            </motion.div>

            <div className={cn(
              "grid gap-6",
              isSplitLayout ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
            )}>
              {slide.comparisonItems?.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <div className="p-6 rounded-2xl bg-white/50 backdrop-blur-md border border-white/60 shadow-sm hover:border-secondary/30 hover:shadow-md transition-all duration-300 group">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1 p-1 bg-red-50 rounded-full">
                        <XCircle className="w-6 h-6 text-red-500" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2 font-display text-primary group-hover:text-primary/80 transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-primary/70 leading-relaxed font-medium">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* --- Main Visual Column (If image exists) --- */}
          {slide.visual && (
            <div className="lg:col-span-5 flex justify-center lg:justify-end relative mt-8 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="relative w-full max-w-[300px]"
              >
                {/* Image Container */}
                <div className="relative z-10">
                  <img
                    src={slide.visual}
                    alt={slide.title}
                    className="w-full h-auto object-contain drop-shadow-2xl"
                  />

                  {/* Decorative Blurs behind image */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl -z-10" />
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10" />
                </div>
              </motion.div>
            </div>
          )}

        </div>
      </div>
    </SlideLayout>
  );
};
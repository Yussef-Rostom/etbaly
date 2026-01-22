import { Slide } from "@/data/slides";
import { motion } from "framer-motion";
import { Sparkles, Rocket, Target, Zap, AlertTriangle, Lightbulb, Check, ArrowRight } from "lucide-react";
import { SlideLayout } from "@/components/ui/SlideLayout";

interface ContentSlideProps {
  slide: Slide;
}

const IconMap: Record<string, any> = {
  Sparkles,
  Rocket,
  Target,
  Zap,
  AlertTriangle,
  Lightbulb
};


export const ContentSlide = ({ slide }: ContentSlideProps) => {
  const IconComponent = slide.icon ? IconMap[slide.icon] : null;
  // If there is an image, we use the split layout.
  const isSplitLayout = !!slide.visual;

  return (
    <SlideLayout centerContent className="overflow-hidden font-display selection:bg-secondary/30 relative">

      {/* 2. Left Corner Image (Entrance Animation Only) */}
      <motion.img
        initial={{ opacity: 0, x: -50, rotate: -10 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        src="/figs/Pasted image (5).png"
        alt="Left Decor"
        className="absolute bottom-[5%] left-[2%] w-12 md:w-24 object-contain z-10 pointer-events-none drop-shadow-xl"
      />

      {/* 3. Right Corner Image (Entrance Animation Only) */}
      <motion.img
        initial={{ opacity: 0, x: 50, rotate: 10 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
        src="/figs/Pasted image (4).png"
        alt="Right Decor"
        className="absolute bottom-[5%] right-[5%] w-32 md:w-64 object-contain z-10 pointer-events-none drop-shadow-2xl"
      />

      <div className={`w-full relative z-20 h-full flex flex-col justify-center ${isSplitLayout ? 'max-w-7xl mx-auto px-8' : 'max-w-5xl mx-auto px-8'}`}>

        <div className={isSplitLayout ? "grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center" : "max-w-4xl mx-auto"}>

          {/* --- Text Column --- */}
          <div className={isSplitLayout ? "lg:col-span-7 order-2 lg:order-1" : "text-center"}>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-10"
            >
              {/* Icon Badge */}
              {IconComponent && (
                <div className={`inline-flex items-center justify-center p-3 rounded-2xl bg-white/60 backdrop-blur-md border border-white/60 shadow-sm mb-6 ${isSplitLayout ? '' : 'mx-auto'}`}>
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-secondary" />
                  </div>
                </div>
              )}

              {/* Title & Subtitle */}
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary leading-[1.1] tracking-tight">
                {slide.title}
              </h1>

              {slide.subtitle && (
                <div className={`flex ${isSplitLayout ? 'justify-start' : 'justify-center'}`}>
                  <div className="px-4 py-1.5 rounded-full border border-secondary/20 bg-secondary/5 text-secondary font-medium text-lg tracking-wide">
                    {slide.subtitle}
                  </div>
                </div>
              )}
            </motion.div>

            <div className="space-y-8">
              {/* Main Body Text */}
              {slide.text && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <div className={`p-6 md:p-8 rounded-3xl bg-white/40 border border-white/60 backdrop-blur-md shadow-sm ${isSplitLayout ? 'text-left' : 'text-center'}`}>
                    <p className="text-xl md:text-2xl leading-relaxed text-primary/80 font-medium">
                      {slide.text}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Bullet Points */}
              {slide.bullets && slide.bullets.length > 0 && (
                <div className={`grid gap-4 ${!isSplitLayout && 'grid-cols-1 md:grid-cols-2 text-left'}`}>
                  {slide.bullets.map((bullet, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + (0.1 * index) }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className="group"
                    >
                      <div className="flex items-start gap-5 p-5 bg-white/60 rounded-2xl border border-white/50 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-md hover:border-secondary/30 transition-all duration-300 cursor-default">

                        {/* Custom Bullet Icon */}
                        <div className="flex-shrink-0 mt-1 w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                          {isSplitLayout ? (
                            <Check className="w-3.5 h-3.5" strokeWidth={3} />
                          ) : (
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={3} />
                          )}
                        </div>

                        <p className="text-lg text-primary/90 font-medium leading-snug group-hover:text-primary transition-colors">
                          {bullet}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* --- Visual Column --- */}
          {slide.visual && (
            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-full max-w-[500px]"
              >
                <div className="relative z-10">

                  {/* Removed the Glass Backdrop div that created the border */}

                  <img
                    src={slide.visual}
                    alt={slide.title}
                    // Removed 'rounded-3xl shadow-...' from here as well for a clean image
                    className="relative z-10 w-full h-auto object-contain"
                  />

                  {/* Decorative Elements */}
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-secondary/10 rounded-full blur-2xl" />
                  <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </SlideLayout>
  );
};
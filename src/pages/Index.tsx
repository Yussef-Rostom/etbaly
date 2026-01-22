import { useEffect } from "react";
import { useSlideNavigation } from "@/hooks/useSlideNavigation";
import { slides, Slide } from "@/data/slides";
import { motion, AnimatePresence } from "framer-motion";
import { SlideControls } from "@/components/SlideControls";
import { GlobalBackground } from "@/components/ui/GlobalBackground";
import { TitleSlide } from "@/components/slides/TitleSlide";
import { AgendaSlide } from "@/components/slides/AgendaSlide";
import { ContentSlide } from "@/components/slides/ContentSlide";
import { ComparisonSlide } from "@/components/slides/ComparisonSlide";
import { WorkflowSlide } from "@/components/slides/WorkflowSlide";
import { DiagramSlide } from "@/components/slides/DiagramSlide";
import { UISlide } from "@/components/slides/UISlide";
import { TechSlide } from "@/components/slides/TechSlide";
import { ConclusionSlide } from "@/components/slides/ConclusionSlide";
import { IntroductionSlide } from "@/components/slides/IntroductionSlide";
import { QnASlide } from "@/components/slides/QnASlide";

const slideComponents: Record<Slide['type'], React.ComponentType<{ slide: Slide }>> = {
  title: TitleSlide,
  agenda: AgendaSlide,
  introduction: IntroductionSlide,
  content: ContentSlide,
  comparison: ComparisonSlide,
  workflow: WorkflowSlide,
  diagram: DiagramSlide,
  ui: UISlide,
  tech: TechSlide,
  conclusion: ConclusionSlide,
  qna: QnASlide,
};

const Index = () => {
  const {
    currentSlide,
    setCurrentSlide,
    direction,
    goToNext,
    goToPrevious
  } = useSlideNavigation(slides.length);

  const currentSlideData = slides[currentSlide];
  const SlideComponent = slideComponents[currentSlideData.type];

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <div className="slide-container">
      <GlobalBackground />
      {/* Mesh pattern overlay */}
      <div className="mesh-pattern" />

      {/* Slide content */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          className="relative z-10"
        >
          <SlideComponent slide={currentSlideData} />
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <SlideControls
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onPrevious={goToPrevious}
        onNext={goToNext}
      />
    </div>
  );
};

export default Index;

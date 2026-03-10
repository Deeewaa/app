import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from '../components/custom/ScrollReveal';
import { useState } from 'react';
import { X, Bird, PawPrint, TreePine, Flower2 } from 'lucide-react';
import { exploreConfig, type HotspotConfig } from '../config';

export function ExploreSection() {
  // Null check for empty config
  if (!exploreConfig.exploreImage || exploreConfig.hotspots.length === 0) {
    return null;
  }

  const [activeHotspot, setActiveHotspot] = useState<HotspotConfig | null>(null);

  // Map iconType string to icon component
  const getIcon = (iconType: HotspotConfig['iconType']) => {
    const iconMap = {
      bird: <Bird className="w-5 h-5" />,
      pawprint: <PawPrint className="w-5 h-5" />,
      treepine: <TreePine className="w-5 h-5" />,
      flower: <Flower2 className="w-5 h-5" />,
    };
    return iconMap[iconType];
  };

  return (
    <section className="relative w-full py-16 sm:py-24 md:py-32 bg-gradient-to-b from-[#F1F8E9] via-[#E8F5E9] to-[#E0F2F1] overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#4CAF50]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#26A69A]/10 rounded-full blur-3xl" />
      </div>

      {/* Section Header */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mb-10 sm:mb-16">
        <ScrollReveal className="text-center">
          {exploreConfig.label && (
            <span className="text-[#FF8F00] text-sm tracking-[0.3em] uppercase mb-4 block font-semibold">
              {exploreConfig.label}
            </span>
          )}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#1B5E20] mb-4">
            {exploreConfig.heading.map((line, index) => (
              <span key={index}>{line}</span>
            ))}
            {exploreConfig.headingAccent && (
              <span className="text-[#FF8F00]"> {exploreConfig.headingAccent}</span>
            )}
          </h2>
          {exploreConfig.description && (
            <p className="text-[#558B2F] text-lg max-w-2xl mx-auto">
              {exploreConfig.description}
            </p>
          )}
        </ScrollReveal>
      </div>

      {/* Interactive Image */}
      <ScrollReveal className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#4CAF50]/20 border-4 border-white">
          {/* Main Image */}
          <img
            src={exploreConfig.exploreImage}
            alt="Explore Scene"
            className="w-full h-auto object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B5E20]/60 via-transparent to-[#1B5E20]/20" />

          {/* Hotspots */}
          {exploreConfig.hotspots.map((hotspot, index) => (
            <motion.button
              key={hotspot.id}
              className="absolute w-14 h-14 -translate-x-1/2 -translate-y-1/2 z-20"
              style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
              onClick={() => setActiveHotspot(hotspot)}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.15, duration: 0.5 }}
              whileHover={{ scale: 1.2 }}
            >
              {/* Pulse Rings */}
              <span className="absolute inset-0 rounded-full bg-[#FF8F00]/40 pulse-ring" />
              <span className="absolute inset-0 rounded-full bg-[#FF8F00]/30 pulse-ring animation-delay-200" />
              
              {/* Center Dot */}
              <span className="absolute inset-2 rounded-full bg-gradient-to-br from-[#FF8F00] to-[#FF6F00] flex items-center justify-center shadow-lg shadow-[#FF8F00]/50">
                <span className="w-3 h-3 rounded-full bg-white" />
              </span>
            </motion.button>
          ))}

          {/* Hint Text */}
          {exploreConfig.hint && (
            <motion.div
              className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm tracking-wider bg-[#1B5E20]/80 px-4 py-2 rounded-full backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              {exploreConfig.hint}
            </motion.div>
          )}
        </div>
      </ScrollReveal>

      {/* Info Modal */}
      <AnimatePresence>
        {activeHotspot && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveHotspot(null)}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-[#1B5E20]/90 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Modal Content */}
            <motion.div
              className="relative bg-white rounded-t-3xl sm:rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#558B2F] hover:bg-[#4CAF50] hover:text-white transition-colors"
                onClick={() => setActiveHotspot(null)}
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image */}
              <div className="relative h-56 bg-gradient-to-b from-[#E8F5E9] to-white flex items-center justify-center">
                <motion.img
                  src={activeHotspot.image}
                  alt={activeHotspot.title}
                  className="h-48 w-auto object-contain"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4CAF50] to-[#2E7D32] flex items-center justify-center text-white">
                    {getIcon(activeHotspot.iconType)}
                  </div>
                  <h3 className="text-2xl font-bold text-[#1B5E20]">
                    {activeHotspot.title}
                  </h3>
                </div>
                <p className="text-[#558B2F] leading-relaxed">
                  {activeHotspot.description}
                </p>
              </div>

              {/* Decorative Border */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#4CAF50] via-[#FF8F00] to-[#26A69A]" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

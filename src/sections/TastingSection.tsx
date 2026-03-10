import { motion } from 'framer-motion';
import { ScrollReveal } from '../components/custom/ScrollReveal';
import { Eye, Wind, Sparkles } from 'lucide-react';
import { tastingConfig, type TastingCardConfig } from '../config';

export function TastingSection() {
  // Null check for empty config
  if (tastingConfig.tastingCards.length === 0) {
    return null;
  }

  // Map iconType string to icon component
  const getIcon = (iconType: TastingCardConfig['iconType']) => {
    const iconMap = {
      eye: <Eye className="w-8 h-8" />,
      wind: <Wind className="w-8 h-8" />,
      sparkles: <Sparkles className="w-8 h-8" />,
    };
    return iconMap[iconType];
  };

  return (
    <section className="relative w-full py-16 sm:py-24 md:py-32 bg-gradient-to-b from-[#E0F2F1] via-[#E8F5E9] to-[#F1F8E9] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#4CAF50]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#FF8F00]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-10 sm:mb-16">
          {tastingConfig.label && (
            <span className="text-[#FF8F00] text-sm tracking-[0.3em] uppercase mb-4 block font-semibold">
              {tastingConfig.label}
            </span>
          )}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#1B5E20] mb-4">
            {tastingConfig.heading.map((line, index) => (
              <span key={index}>{line}</span>
            ))}
            {tastingConfig.headingAccent && (
              <span className="text-[#FF8F00]"> {tastingConfig.headingAccent}</span>
            )}
          </h2>
          {tastingConfig.description && (
            <p className="text-[#558B2F] text-lg max-w-2xl mx-auto">
              {tastingConfig.description}
            </p>
          )}
        </ScrollReveal>

        {/* Tasting Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {tastingConfig.tastingCards.map((card, index) => (
            <ScrollReveal key={card.title} delay={index * 0.15} direction="up">
              <motion.div
                className="relative group h-full"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative h-full bg-white border border-[#4CAF50]/20 rounded-3xl p-8 overflow-hidden transition-all duration-300 group-hover:border-[#4CAF50]/50 group-hover:shadow-xl group-hover:shadow-[#4CAF50]/10">
                  {/* Background Glow */}
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#4CAF50]/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon */}
                  <motion.div
                    className="relative w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-[#4CAF50] to-[#2E7D32] flex items-center justify-center text-white shadow-lg"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    {getIcon(card.iconType)}
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-[#1B5E20] mb-3">
                    {card.title}
                  </h3>
                  <p className="text-[#558B2F] mb-6 leading-relaxed">
                    {card.description}
                  </p>

                  {/* Notes */}
                  <div className="space-y-2">
                    {card.notes.map((note, noteIndex) => (
                      <motion.div
                        key={note}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + noteIndex * 0.1 }}
                      >
                        <div className="w-2 h-2 rounded-full bg-[#FF8F00]" />
                        <span className="text-[#2E7D32] text-sm font-medium">{note}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bottom Line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4CAF50] via-[#FF8F00] to-[#26A69A] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Flavor Profile */}
        {(tastingConfig.flavorWheel.title || tastingConfig.flavorWheel.bars.length > 0) && (
          <ScrollReveal delay={0.4} className="mt-20">
            <div className="relative bg-white border border-[#4CAF50]/20 rounded-3xl p-6 sm:p-8 md:p-12 overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#4CAF50] rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FF8F00] rounded-full blur-3xl" />
              </div>

              <div className="relative grid md:grid-cols-2 gap-12 items-center">
                {/* Description */}
                <div>
                  {tastingConfig.flavorWheel.title && (
                    <h3 className="text-2xl md:text-3xl font-bold text-[#1B5E20] mb-4">
                      {tastingConfig.flavorWheel.title}
                    </h3>
                  )}
                  {tastingConfig.flavorWheel.description && (
                    <p className="text-[#558B2F] leading-relaxed mb-6">
                      {tastingConfig.flavorWheel.description}
                    </p>
                  )}
                  {tastingConfig.flavorWheel.tags.length > 0 && (
                    <div className="flex flex-wrap gap-3">
                      {tastingConfig.flavorWheel.tags.map((note) => (
                        <span
                          key={note}
                          className="px-4 py-2 bg-gradient-to-r from-[#4CAF50] to-[#2E7D32] text-white text-sm rounded-full font-medium"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Visual Bars */}
                {tastingConfig.flavorWheel.bars.length > 0 && (
                  <div className="space-y-4">
                    {tastingConfig.flavorWheel.bars.map((item) => (
                      <div key={item.label}>
                        <div className="flex justify-between mb-2">
                          <span className="text-[#2E7D32] text-sm font-medium">{item.label}</span>
                          <span className="text-[#FF8F00] text-sm font-bold">{item.value}%</span>
                        </div>
                        <div className="h-3 bg-[#E8F5E9] rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: item.color }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.value}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}

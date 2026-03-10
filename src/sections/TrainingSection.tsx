import { motion } from 'framer-motion';
import { ScrollReveal } from '../components/custom/ScrollReveal';
import { BookOpen, Users, Sprout, Award, CheckCircle, Calendar } from 'lucide-react';
import { trainingConfig } from '../config';

export function TrainingSection() {
  // Null check for empty config
  if (!trainingConfig.heading || trainingConfig.programs.length === 0) {
    return null;
  }

  const getIcon = (iconType: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      bookopen: <BookOpen className="w-8 h-8" />,
      users: <Users className="w-8 h-8" />,
      sprout: <Sprout className="w-8 h-8" />,
      award: <Award className="w-8 h-8" />,
    };
    return iconMap[iconType] || <Sprout className="w-8 h-8" />;
  };

  return (
    <section className="relative w-full py-16 sm:py-24 md:py-32 bg-gradient-to-b from-[#E8F5E9] via-[#F1F8E9] to-[#E0F2F1] overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#4CAF50]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#26A69A]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#81C784]/5 rounded-full blur-3xl" />
      </div>

      {/* Decorative Leaves */}
      <motion.img
        src="/images/leaf_1.png"
        alt=""
        className="absolute top-20 right-10 w-32 h-32 opacity-20 pointer-events-none"
        animate={{ rotate: [-5, 5, -5], y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src="/images/leaf_2.png"
        alt=""
        className="absolute bottom-20 left-10 w-28 h-28 opacity-20 pointer-events-none"
        animate={{ rotate: [5, -5, 5], y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-10 sm:mb-16">
          {trainingConfig.label && (
            <span className="text-[#2E7D32] text-sm tracking-[0.3em] uppercase mb-4 block font-semibold">
              {trainingConfig.label}
            </span>
          )}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#1B5E20] mb-4">
            {trainingConfig.heading.map((line, index) => (
              <span key={index}>{line}</span>
            ))}
            {trainingConfig.headingAccent && (
              <span className="text-[#FF8F00]">{trainingConfig.headingAccent}</span>
            )}
          </h2>
          {trainingConfig.description && (
            <p className="text-[#388E3C] text-lg max-w-2xl mx-auto">
              {trainingConfig.description}
            </p>
          )}
        </ScrollReveal>

        {/* Training Programs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-16">
          {trainingConfig.programs.map((program, index) => (
            <ScrollReveal key={program.title} delay={index * 0.1} direction="up">
              <motion.div
                className="relative group h-full"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative h-full bg-white/80 backdrop-blur-sm border border-[#4CAF50]/20 rounded-2xl p-6 overflow-hidden transition-all duration-300 group-hover:border-[#4CAF50]/50 group-hover:shadow-xl group-hover:shadow-[#4CAF50]/10">
                  {/* Background Glow */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#4CAF50]/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon */}
                  <motion.div
                    className="relative w-16 h-16 mb-5 rounded-xl bg-gradient-to-br from-[#4CAF50] to-[#2E7D32] flex items-center justify-center text-white shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {getIcon(program.iconType)}
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#1B5E20] mb-2">
                    {program.title}
                  </h3>
                  <p className="text-[#558B2F] text-sm mb-4">
                    {program.description}
                  </p>

                  {/* Duration Badge */}
                  <div className="flex items-center gap-2 text-[#FF8F00] text-sm font-medium">
                    <Calendar className="w-4 h-4" />
                    {program.duration}
                  </div>

                  {/* Bottom Line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4CAF50] via-[#FF8F00] to-[#26A69A] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Features & CTA */}
        <ScrollReveal delay={0.3}>
          <div className="relative bg-gradient-to-br from-white/90 to-[#E8F5E9]/90 border border-[#4CAF50]/20 rounded-3xl p-6 sm:p-8 md:p-12 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#4CAF50] rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FF8F00] rounded-full blur-3xl" />
            </div>

            <div className="relative grid md:grid-cols-2 gap-12 items-center">
              {/* Left - Features */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#1B5E20] mb-4">
                  {trainingConfig.featuresTitle}
                </h3>
                <p className="text-[#388E3C] mb-6">
                  {trainingConfig.featuresDescription}
                </p>
                <div className="space-y-3">
                  {trainingConfig.features.map((feature, index) => (
                    <motion.div
                      key={feature}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-[#4CAF50] flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-[#2E7D32]">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right - CTA */}
              <div className="text-center md:text-left">
                <div className="bg-gradient-to-br from-[#4CAF50] to-[#2E7D32] rounded-2xl p-8 text-white">
                  <Award className="w-12 h-12 mx-auto md:mx-0 mb-4 text-[#FFEB3B]" />
                  <h4 className="text-xl font-bold mb-2">
                    {trainingConfig.ctaTitle}
                  </h4>
                  <p className="text-white/80 mb-6 text-sm">
                    {trainingConfig.ctaDescription}
                  </p>
                  <motion.button
                    className="w-full py-4 bg-white text-[#2E7D32] font-bold rounded-xl hover:bg-[#FFEB3B] hover:text-[#1B5E20] transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {trainingConfig.ctaButton}
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

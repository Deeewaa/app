import { motion, useInView } from 'framer-motion';
import { ScrollReveal } from '../components/custom/ScrollReveal';
import { useRef, useEffect, useState } from 'react';
import { storyConfig } from '../config';
import { Leaf } from 'lucide-react';

function AnimatedCounter({ value, suffix = '' }: { value: string; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    if (isInView) {
      const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
      const duration = 2000;
      const steps = 60;
      const increment = numericValue / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setDisplayValue(value);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(current) + suffix);
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, value, suffix]);

  return <span ref={ref}>{displayValue}</span>;
}

export function StorySection() {
  // Null check for empty config
  if (!storyConfig.storyImage || storyConfig.paragraphs.length === 0) {
    return null;
  }

  return (
    <section className="relative w-full py-16 sm:py-24 md:py-32 bg-gradient-to-b from-[#E8F5E9] via-[#F1F8E9] to-[#E0F2F1] overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#4CAF50]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#26A69A]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Image Column */}
          <ScrollReveal direction="left" className="relative">
            <div className="relative">
              {/* Main Image */}
              <motion.div
                className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#4CAF50]/20"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={storyConfig.storyImage}
                  alt="Our Story"
                  className="w-full h-64 sm:h-80 md:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B5E20]/40 to-transparent" />
              </motion.div>

              {/* Floating Badge */}
              <motion.div
                className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white rounded-2xl p-4 sm:p-6 shadow-xl border border-[#4CAF50]/20"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#4CAF50] to-[#2E7D32] rounded-xl flex items-center justify-center">
                    <Leaf className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#1B5E20]">10+</p>
                    <p className="text-sm text-[#558B2F]">Years Experience</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Content Column */}
          <div className="lg:pl-8">
            <ScrollReveal direction="right">
              {storyConfig.label && (
                <span className="text-[#FF8F00] text-sm tracking-[0.3em] uppercase mb-4 block font-semibold">
                  {storyConfig.label}
                </span>
              )}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1B5E20] mb-6">
                {storyConfig.heading.map((line, index) => (
                  <span key={index}>{line}</span>
                ))}
                {storyConfig.headingAccent && (
                  <span className="text-[#FF8F00]"> {storyConfig.headingAccent}</span>
                )}
              </h2>
            </ScrollReveal>

            {/* Paragraphs */}
            <div className="space-y-4 mb-10">
              {storyConfig.paragraphs.map((paragraph, index) => (
                <ScrollReveal key={index} delay={index * 0.1} direction="right">
                  <p className="text-[#558B2F] leading-relaxed">
                    {paragraph}
                  </p>
                </ScrollReveal>
              ))}
            </div>

            {/* Stats */}
            <ScrollReveal delay={0.3}>
              <div className="grid grid-cols-2 gap-3 sm:gap-6">
                {storyConfig.stats.map((stat) => (
                  <motion.div
                    key={stat.label}
                    className="text-center p-4 bg-white/80 backdrop-blur-sm rounded-2xl border border-[#4CAF50]/20"
                    whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(76, 175, 80, 0.15)' }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-3xl md:text-4xl font-bold text-[#2E7D32] mb-1">
                      <AnimatedCounter value={stat.value} />
                    </p>
                    <p className="text-sm text-[#558B2F]">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

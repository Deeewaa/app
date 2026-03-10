import { motion } from 'framer-motion';
import { ScrollReveal } from '../components/custom/ScrollReveal';
import { Check, ShoppingBag, Star } from 'lucide-react';
import { productConfig } from '../config';

export function ProductSection() {
  // Null check for empty config
  if (!productConfig.productImage || !productConfig.productTitle) {
    return null;
  }

  return (
    <section className="relative w-full py-24 md:py-32 bg-gradient-to-b from-[#E0F2F1] via-[#E8F5E9] to-[#F1F8E9] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#4CAF50]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-[#FF8F00]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-10 sm:mb-16">
          {productConfig.label && (
            <span className="text-[#FF8F00] text-sm tracking-[0.3em] uppercase mb-4 block font-semibold">
              {productConfig.label}
            </span>
          )}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#1B5E20]">
            {productConfig.heading.map((line, index) => (
              <span key={index}>{line}</span>
            ))}
            {productConfig.headingAccent && (
              <span className="text-[#FF8F00]"> {productConfig.headingAccent}</span>
            )}
          </h2>
        </ScrollReveal>

        {/* ── MOBILE CARD LAYOUT (visible only on small/medium screens) ── */}
        <div className="block lg:hidden mb-10">
          <ScrollReveal>
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-[#1B5E20]/20 mx-auto max-w-sm">
              {/* Top: image on light background */}
              <div className="relative bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] pt-8 pb-0 flex justify-center">
                {/* Rating pill — top right */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-2 shadow-md flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-[#FF8F00] text-[#FF8F00]" />
                  <span className="text-[#1B5E20] font-bold text-sm">4.9</span>
                </div>
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  <img
                    src={productConfig.productImage}
                    alt="Product Packaging"
                    className="w-56 h-auto object-contain drop-shadow-2xl"
                  />
                </motion.div>
              </div>

              {/* Bottom dark green panel — inspired by reference card design */}
              <div className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] px-5 pt-6 pb-8 rounded-t-3xl -mt-5 relative z-20">
                {/* Title & Price pill */}
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-white text-xl font-bold leading-snug flex-1 pr-3">
                    {productConfig.productTitle}
                  </h3>
                  {productConfig.price && (
                    <div className="bg-white/20 border border-white/30 px-3 py-1.5 rounded-full shrink-0">
                      <span className="text-[#FFEB3B] font-bold text-base">{productConfig.price}</span>
                    </div>
                  )}
                </div>

                {/* Description */}
                {productConfig.description && (
                  <p className="text-white/70 text-sm leading-relaxed mb-4 line-clamp-3">
                    {productConfig.description}
                  </p>
                )}

                {/* Features — compact on mobile */}
                {productConfig.features.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 mb-5">
                    {productConfig.features.slice(0, 4).map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-[#4CAF50] flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-white/80 text-xs font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Divider */}
                <div className="h-px bg-white/10 mb-5" />

                {/* CTA */}
                {productConfig.ctaPrimary && (
                  <a href="https://wa.me/260772411885" target="_blank" rel="noopener noreferrer">
                    <motion.button
                      className="w-full flex items-center justify-center gap-3 py-4 bg-white text-[#2E7D32] font-bold rounded-2xl shadow-lg active:scale-95 transition-transform"
                      whileTap={{ scale: 0.97 }}
                    >
                      <ShoppingBag className="w-5 h-5" />
                      {productConfig.ctaPrimary}
                    </motion.button>
                  </a>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* ── DESKTOP GRID LAYOUT (hidden on mobile) ── */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-16 items-center">
          {/* Product Image */}
          <ScrollReveal direction="left" className="relative">
            <div className="relative flex justify-center">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-[#4CAF50]/10 blur-3xl scale-75" />
              
              {/* Main Product Image */}
              <motion.div
                className="relative"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <img
                  src={productConfig.productImage}
                  alt="Product Packaging"
                  className="relative w-full max-w-lg h-auto object-contain drop-shadow-2xl rounded-3xl"
                />
              </motion.div>

              {/* Decorative Elements */}
              <motion.div
                className="absolute -top-8 -right-8 w-24 h-24 border-2 border-[#4CAF50]/30 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-16 h-16 border-2 border-[#FF8F00]/30 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              />

              {/* Rating Badge */}
              <motion.div
                className="absolute top-4 right-4 bg-white rounded-xl p-3 shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FF8F00] text-[#FF8F00]" />
                  ))}
                </div>
                <p className="text-xs text-[#558B2F] mt-1">4.9/5 Rating</p>
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Product Info */}
          <div>
            <ScrollReveal direction="right" delay={0.1}>
              <h3 className="text-3xl md:text-4xl font-bold text-[#1B5E20] mb-4">
                {productConfig.productTitle}
              </h3>
            </ScrollReveal>

            {productConfig.description && (
              <ScrollReveal direction="right" delay={0.2}>
                <p className="text-[#558B2F] text-lg mb-8 leading-relaxed">
                  {productConfig.description}
                </p>
              </ScrollReveal>
            )}

            {/* Features List */}
            {productConfig.features.length > 0 && (
              <ScrollReveal direction="right" delay={0.3}>
                <div className="grid grid-cols-2 gap-4 mb-10">
                  {productConfig.features.map((feature, index) => (
                    <motion.div
                      key={feature}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + index * 0.05, duration: 0.5 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-[#4CAF50] flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-[#2E7D32] text-sm font-medium">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </ScrollReveal>
            )}

            {/* Price and CTA */}
            {(productConfig.price || productConfig.specs) && (
              <ScrollReveal direction="right" delay={0.4}>
                <div className="flex items-center gap-8 mb-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-[#4CAF50]/20">
                  {productConfig.price && (
                    <div>
                      {productConfig.priceLabel && (
                        <span className="text-[#558B2F] text-sm block mb-1">{productConfig.priceLabel}</span>
                      )}
                      <span className="text-4xl font-bold text-[#FF8F00]">{productConfig.price}</span>
                    </div>
                  )}
                  {productConfig.price && productConfig.specs && (
                    <div className="h-12 w-px bg-[#4CAF50]/30" />
                  )}
                  {productConfig.specs && (
                    <div>
                      {productConfig.specsLabel && (
                        <span className="text-[#558B2F] text-sm block mb-1">{productConfig.specsLabel}</span>
                      )}
                      <span className="text-[#2E7D32] font-medium">{productConfig.specs}</span>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            )}

            {(productConfig.ctaPrimary || productConfig.ctaSecondary) && (
              <ScrollReveal direction="right" delay={0.5}>
                <div className="flex gap-4">
                  {productConfig.ctaPrimary && (
                    <a href="https://wa.me/260772411885" target="_blank" rel="noopener noreferrer" className="flex-1">
                      <motion.button
                        className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#FF8F00] to-[#FF6F00] text-white font-bold rounded-full transition-all duration-300 shadow-lg shadow-[#FF8F00]/30"
                        whileHover={{ scale: 1.02, boxShadow: '0 10px 40px rgba(255, 143, 0, 0.4)' }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <ShoppingBag className="w-5 h-5" />
                        {productConfig.ctaPrimary}
                      </motion.button>
                    </a>
                  )}
                  {productConfig.ctaSecondary && (
                    <motion.button
                      className="px-8 py-4 border-2 border-[#4CAF50] text-[#2E7D32] font-bold rounded-full transition-all duration-300 hover:bg-[#4CAF50] hover:text-white"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {productConfig.ctaSecondary}
                    </motion.button>
                  )}
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

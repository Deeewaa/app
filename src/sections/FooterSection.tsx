import { motion } from 'framer-motion';
import { ScrollReveal } from '../components/custom/ScrollReveal';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone, Leaf, Send } from 'lucide-react';
import { footerConfig, siteConfig } from '../config';

export function FooterSection() {
  // Null check for empty config
  if (!footerConfig.brandName) {
    return null;
  }

  // Map platform string to icon component
  const getSocialIcon = (platform: 'instagram' | 'facebook' | 'twitter') => {
    const iconMap = {
      instagram: <Instagram className="w-5 h-5" />,
      facebook: <Facebook className="w-5 h-5" />,
      twitter: <Twitter className="w-5 h-5" />,
    };
    return iconMap[platform];
  };

  return (
    <footer className="relative w-full bg-gradient-to-b from-[#1B5E20] via-[#2E7D32] to-[#1B5E20] overflow-hidden">
      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#4CAF50] via-[#FF8F00] to-[#26A69A]" />

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#FFEB3B] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#4CAF50] rounded-full blur-3xl" />
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 md:py-24">
        <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand Column */}
          <ScrollReveal className="lg:col-span-2">
            <div className="mb-6 flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-white shadow-lg border-2 border-[#FFEB3B]">
                <img
                  src={siteConfig.logo}
                  alt="Happy Planet"
                  className="w-full h-full object-contain"
                  style={{ 
                    transform: `scale(${siteConfig.logoScale}) translate(${siteConfig.logoOffsetX}, ${siteConfig.logoOffsetY})` 
                  }}
                />
              </div>
              <div>
                <h3 className="font-display text-3xl md:text-4xl font-bold text-white">
                  {footerConfig.brandName.split(' ').map((word, index) => (
                    <span key={index}>
                      {index === 0 ? word : <span className="text-[#FFEB3B]">{word}</span>}
                      {index < footerConfig.brandName.split(' ').length - 1 && ' '}
                    </span>
                  ))}
                </h3>
                {footerConfig.brandTagline && (
                  <p className="text-[#A5D6A7] tracking-wider text-sm">{footerConfig.brandTagline}</p>
                )}
              </div>
            </div>
            {footerConfig.brandDescription && (
              <p className="text-[#C8E6C9] leading-relaxed mb-6 max-w-md">
                {footerConfig.brandDescription}
              </p>
            )}

            {/* Social Links */}
            {footerConfig.socialLinks.length > 0 && (
              <div className="flex gap-4">
                {footerConfig.socialLinks.map((social) => (
                  <motion.a
                    key={social.platform}
                    href={social.href}
                    className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-[#FF8F00] hover:border-[#FF8F00] transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.platform}
                  >
                    {getSocialIcon(social.platform)}
                  </motion.a>
                ))}
              </div>
            )}
          </ScrollReveal>

          {/* Navigation Column */}
          {(footerConfig.navSectionTitle || footerConfig.navLinks.length > 0) && (
            <ScrollReveal delay={0.1}>
              {footerConfig.navSectionTitle && (
                <h4 className="text-white font-semibold tracking-wider mb-6 flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-[#FFEB3B]" />
                  {footerConfig.navSectionTitle}
                </h4>
              )}
              {footerConfig.navLinks.length > 0 && (
                <ul className="space-y-3">
                  {footerConfig.navLinks.map((link) => (
                    <li key={link.label}>
                      <motion.a
                        href={link.href}
                        className="text-[#C8E6C9] hover:text-[#FFEB3B] transition-colors duration-300 inline-flex items-center gap-2 group"
                        whileHover={{ x: 4 }}
                      >
                        <span className="w-0 h-px bg-[#FFEB3B] group-hover:w-4 transition-all duration-300" />
                        {link.label}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              )}
            </ScrollReveal>
          )}

          {/* Contact Column */}
          {(footerConfig.contactSectionTitle || footerConfig.contactAddress || footerConfig.contactPhone || footerConfig.contactEmail) && (
            <ScrollReveal delay={0.2}>
              {footerConfig.contactSectionTitle && (
                <h4 className="text-white font-semibold tracking-wider mb-6 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-[#FFEB3B]" />
                  {footerConfig.contactSectionTitle}
                </h4>
              )}
              <ul className="space-y-4">
                {footerConfig.contactAddress && (
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#FFEB3B] flex-shrink-0 mt-0.5" />
                    <span className="text-[#C8E6C9]">
                      {footerConfig.contactAddress.split('\n').map((line, index) => (
                        <span key={index}>
                          {line}
                          {index < footerConfig.contactAddress.split('\n').length - 1 && <br />}
                        </span>
                      ))}
                    </span>
                  </li>
                )}
                {footerConfig.contactPhone && (
                  <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#FFEB3B] flex-shrink-0" />
                    <span className="text-[#C8E6C9]">{footerConfig.contactPhone}</span>
                  </li>
                )}
                {footerConfig.contactEmail && (
                  <li className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[#FFEB3B] flex-shrink-0" />
                    <span className="text-[#C8E6C9]">{footerConfig.contactEmail}</span>
                  </li>
                )}
              </ul>
            </ScrollReveal>
          )}
        </div>

        {/* Newsletter */}
        {(footerConfig.newsletterTitle || footerConfig.newsletterButton) && (
          <ScrollReveal delay={0.3} className="mt-16 pt-12 border-t border-white/10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                {footerConfig.newsletterTitle && (
                  <h4 className="text-white font-semibold tracking-wider mb-2">
                    {footerConfig.newsletterTitle}
                  </h4>
                )}
                {footerConfig.newsletterDescription && (
                  <p className="text-[#C8E6C9] text-sm">
                    {footerConfig.newsletterDescription}
                  </p>
                )}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder={footerConfig.newsletterPlaceholder || "Email"}
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 text-white placeholder:text-[#A5D6A7] focus:outline-none focus:border-[#FFEB3B] transition-colors sm:w-64 rounded-full"
                />
                {footerConfig.newsletterButton && (
                  <motion.button
                    className="px-6 py-3 bg-gradient-to-r from-[#FF8F00] to-[#FF6F00] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-[#FF8F00]/30 transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Send className="w-5 h-5" />
                  </motion.button>
                )}
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>

      {/* Bottom Bar */}
      {(footerConfig.copyright || footerConfig.policyLinks.length > 0) && (
        <div className="relative z-10 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {footerConfig.copyright && (
                <p className="text-[#A5D6A7]/80 text-sm">
                  {footerConfig.copyright}
                </p>
              )}
              {footerConfig.policyLinks.length > 0 && (
                <div className="flex gap-6">
                  {footerConfig.policyLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="text-[#A5D6A7]/80 text-sm hover:text-[#FFEB3B] transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Decorative Leaves */}
      <motion.img
        src="/images/leaf_1.png"
        alt=""
        className="absolute bottom-0 left-0 w-48 h-48 opacity-10 pointer-events-none"
        animate={{ rotate: [-5, 5, -5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src="/images/leaf_2.png"
        alt=""
        className="absolute bottom-0 right-0 w-40 h-40 opacity-10 pointer-events-none"
        animate={{ rotate: [5, -5, 5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </footer>
  );
}

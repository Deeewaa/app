import { motion } from 'framer-motion';
import { JungleLeaf } from '../components/custom/JungleLeaf';
import { heroConfig, siteConfig } from '../config';


export function HeroSection() {
  // Null check for empty config
  if (!heroConfig.heroImage || !heroConfig.titleLine1 || !heroConfig.titleLine2) {
    return null;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, y: 80, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#00695C]">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `radial-gradient(circle at 20% 30%, rgba(255, 235, 59, 0.3) 0%, transparent 40%),
                           radial-gradient(circle at 80% 70%, rgba(76, 175, 80, 0.3) 0%, transparent 40%),
                           radial-gradient(circle at 50% 50%, rgba(255, 143, 0, 0.1) 0%, transparent 50%)`,
        }} />
        {/* Floating bubbles */}
        <motion.div
          className="absolute top-20 left-[10%] w-4 h-4 bg-[#FFEB3B]/30 rounded-full"
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-40 right-[15%] w-6 h-6 bg-[#4CAF50]/30 rounded-full"
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        />
        <motion.div
          className="absolute bottom-40 left-[20%] w-3 h-3 bg-[#FF8F00]/30 rounded-full"
          animate={{ y: [0, -15, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
        />
      </div>

      {/* Decorative Leaves */}
      {heroConfig.leafImages[0] && (
        <>
          <JungleLeaf
            src={heroConfig.leafImages[0]}
            position={{ x: '-5%', y: '10%' }}
            size={300}
            rotation={-15}
            followMouse
            sway
            zIndex={5}
          />
          <JungleLeaf
            src={heroConfig.leafImages[0]}
            position={{ x: '85%', y: '50%' }}
            size={200}
            rotation={45}
            followMouse
            zIndex={3}
          />
        </>
      )}
      {heroConfig.leafImages[1] && (
        <>
          <JungleLeaf
            src={heroConfig.leafImages[1]}
            position={{ x: '75%', y: '5%' }}
            size={350}
            rotation={25}
            followMouse
            sway
            zIndex={5}
          />
          <JungleLeaf
            src={heroConfig.leafImages[1]}
            position={{ x: '-8%', y: '55%' }}
            size={250}
            rotation={-30}
            followMouse
            zIndex={3}
          />
        </>
      )}

      {/* Main Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center min-h-[100svh] px-4 sm:px-6 pt-20 pb-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo Display */}
        <motion.div variants={itemVariants} className="mb-4 sm:mb-6">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full overflow-hidden bg-white shadow-2xl shadow-black/20 border-4 border-[#FFEB3B] flex items-center justify-center">
            <img
              src={siteConfig.logo}
              alt="Happy Planet"
              className="w-full h-full object-contain"
              style={{ 
                transform: `scale(${siteConfig.logoScale}) translate(${siteConfig.logoOffsetX}, ${siteConfig.logoOffsetY})` 
              }}
            />
          </div>
        </motion.div>

        {/* Brand Name */}
        {heroConfig.subtitle && (
          <motion.div variants={itemVariants} className="text-center mb-2 sm:mb-4">
            <span className="text-[#FFEB3B] text-xs sm:text-sm tracking-[0.3em] sm:tracking-[0.4em] uppercase font-medium">
              {heroConfig.subtitle}
            </span>
          </motion.div>
        )}

        <motion.h1
          variants={itemVariants}
          className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-center mb-1 sm:mb-2 tracking-wide"
        >
          <span className="text-[#FFEB3B] drop-shadow-lg">{heroConfig.titleLine1}</span>
        </motion.h1>
        <motion.h1
          variants={itemVariants}
          className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-center mb-4 sm:mb-8 tracking-wide"
        >
          <span className="text-white drop-shadow-lg">{heroConfig.titleLine2}</span>
        </motion.h1>

        {heroConfig.tagline && (
          <motion.p
            variants={itemVariants}
            className="text-white/80 text-sm sm:text-lg md:text-xl text-center mb-6 sm:mb-12 tracking-wider sm:tracking-widest px-4"
          >
            {heroConfig.tagline}
          </motion.p>
        )}

        {/* Hero Image */}
        <motion.div
          variants={imageVariants}
          className="relative mb-10 sm:mb-12"
        >
          <motion.div
            className="relative w-56 h-72 sm:w-72 sm:h-96 md:w-80 md:h-[28rem] lg:w-96 lg:h-[32rem]"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-[#FFEB3B]/20 blur-3xl rounded-full scale-75" />

            <img
              src={heroConfig.heroImage}
              alt="Happy Planet Products"
              className="relative w-full h-full object-cover rounded-2xl shadow-2xl border-4 border-white/20"
            />

            {/* Product Badge */}
            {heroConfig.chocolateText && (
              <motion.div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/95 backdrop-blur-sm border-2 border-[#4CAF50] px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.6 }}
              >
                <span className="text-[#2E7D32] font-semibold text-xs sm:text-sm tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#4CAF50] rounded-full animate-pulse" />
                  {heroConfig.chocolateText}
                </span>
              </motion.div>
            )}
          </motion.div>
        </motion.div>

      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#E8F5E9] to-transparent z-20" />
    </section>
  );
}

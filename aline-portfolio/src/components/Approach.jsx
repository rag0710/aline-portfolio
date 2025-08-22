import { useEffect, useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Target, Zap } from 'lucide-react';

const Approach = () => {
  const { t } = useTranslation();
  const [isSticky, setIsSticky] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { threshold: 0.3 });

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setIsSticky(rect.top <= 100 && rect.bottom >= window.innerHeight);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const points = t('approach.points', { returnObjects: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const icons = [Target, TrendingUp, Zap];

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-b from-[#0b0e14] to-[#1a1f2e] py-20"
      id="approach"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className={`${isSticky ? 'sticky top-20' : ''} space-y-8`}
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                {t('approach.title')}
              </h2>
              <p className="text-xl text-white/80 leading-relaxed">
                {t('approach.subtitle')}
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              {points.map((point, index) => {
                const Icon = icons[index];
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                      <Icon className="text-white" size={20} />
                    </div>
                    <p className="text-lg text-white/90 leading-relaxed pt-2">
                      {point}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Content - Metric Highlight */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 rounded-3xl p-8 lg:p-12">
              <div className="text-center space-y-6">
                <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="text-white" size={32} />
                </div>
                
                <div>
                  <div className="text-5xl lg:text-6xl font-bold text-white mb-2">
                    +25%
                  </div>
                  <p className="text-xl text-white/80">
                    {t('approach.metric')}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/20">
                  <p className="text-white/70 text-sm">
                    Resultado comprovado em projetos reais
                  </p>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-xl"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Approach;


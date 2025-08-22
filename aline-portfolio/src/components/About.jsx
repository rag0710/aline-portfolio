import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { MapPin, Languages, Calendar, Award } from 'lucide-react';

const About = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { threshold: 0.3 });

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

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-b from-[#0b0e14] to-[#1a1f2e] py-20"
      id="about"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left Content - Profile Image */}
          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Profile Image Placeholder */}
              <div className="aspect-square bg-gradient-to-br from-white/20 to-white/5 rounded-3xl flex items-center justify-center border border-white/10">
                <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">AT</span>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-xl"></div>
            </div>
          </motion.div>

          {/* Right Content - Profile Info */}
          <motion.div
            variants={itemVariants}
            className="space-y-8"
          >
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                {t('about.title')}
              </h2>
              <p className="text-xl text-white/80 leading-relaxed">
                {t('about.description')}
              </p>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Calendar className="text-blue-400" size={20} />
                  <span className="text-white/80 text-sm">Experiência</span>
                </div>
                <p className="text-2xl font-bold text-white">7+ anos</p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Languages className="text-green-400" size={20} />
                  <span className="text-white/80 text-sm">Idiomas</span>
                </div>
                <p className="text-2xl font-bold text-white">PT/EN/ES</p>
              </div>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Award className="mr-2 text-yellow-400" size={20} />
                Principais Skills
              </h3>
              <p className="text-white/80 leading-relaxed">
                {t('about.skills')}
              </p>
            </div>

            {/* Availability Card */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30 rounded-xl p-6"
            >
              <div className="flex items-center space-x-3 mb-2">
                <MapPin className="text-green-400" size={20} />
                <span className="text-green-300 font-medium">Status</span>
              </div>
              <p className="text-white font-medium">
                {t('about.availability')}
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;


import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ExternalLink, FileText, Building2, Cloud, Zap, BarChart3 } from 'lucide-react';

const Projects = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { threshold: 0.1 });

  const projects = t('projects.items', { returnObjects: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const icons = [Building2, Cloud, Zap, BarChart3];

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-b from-[#1a1f2e] to-[#0b0e14] py-20"
      id="projects"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            {t('projects.title')}
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Projetos que transformaram processos e geraram resultados mensuráveis
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className="group"
              >
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 h-full hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                  {/* Project Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-white/20 to-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-white" size={28} />
                  </div>

                  {/* Project Content */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-lg text-white/80 font-medium">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Result Badge */}
                    <div className="inline-block">
                      <span className="bg-gradient-to-r from-green-500/20 to-blue-500/20 text-green-300 px-4 py-2 rounded-full text-sm font-medium border border-green-500/30">
                        {project.result}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-white/70 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                      <Button
                        variant="outline"
                        className="border-white/30 text-white hover:bg-white/10 transition-all duration-200 group/btn"
                      >
                        <ExternalLink className="mr-2 group-hover/btn:scale-110 transition-transform duration-200" size={16} />
                        {t('projects.viewDetails')}
                      </Button>
                      <Button
                        variant="ghost"
                        className="text-white/80 hover:text-white hover:bg-white/5 transition-all duration-200 group/btn"
                      >
                        <FileText className="mr-2 group-hover/btn:scale-110 transition-transform duration-200" size={16} />
                        {t('projects.presentation')}
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-white/80 text-lg mb-6">
            Interessado em saber mais sobre estes projetos?
          </p>
          <Button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white text-black hover:bg-white/90 transition-all duration-200 font-medium px-8 py-3 rounded-full text-lg"
          >
            Vamos conversar
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;


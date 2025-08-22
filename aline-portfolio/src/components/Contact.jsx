import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, Linkedin, Download, ArrowRight } from 'lucide-react';

const Contact = () => {
  const { t, i18n } = useTranslation();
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

  const handleEmailClick = () => {
    window.open('mailto:alinetorresatr94@gmail.com', '_blank');
  };

  const handleLinkedInClick = () => {
    window.open('https://www.linkedin.com/in/alinedigitalinnovation/', '_blank');
  };

  const handleCVDownload = () => {
    // Placeholder for CV download - would link to actual CV files
    const cvFiles = {
      pt: '/cv-aline-torres-pt.pdf',
      en: '/cv-aline-torres-en.pdf',
      es: '/cv-aline-torres-es.pdf'
    };
    
    const cvFile = cvFiles[i18n.language] || cvFiles.pt;
    // In a real implementation, this would trigger the download
    console.log(`Downloading CV: ${cvFile}`);
  };

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-b from-[#1a1f2e] to-[#0b0e14] py-20 flex items-center"
      id="contact"
    >
      <div className="max-w-4xl mx-auto px-6 text-center w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12"
        >
          {/* Main Title */}
          <motion.div variants={itemVariants}>
            <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              {t('contact.title')}
            </h2>
            <p className="text-xl md:text-2xl text-white/80">
              {t('contact.subtitle')}
            </p>
          </motion.div>

          {/* Contact Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            {/* Email Button */}
            <Button
              onClick={handleEmailClick}
              className="bg-white text-black hover:bg-white/90 transition-all duration-200 font-medium px-8 py-4 rounded-full text-lg group min-w-[200px]"
            >
              <Mail className="mr-3 group-hover:scale-110 transition-transform duration-200" size={20} />
              {t('contact.email')}
              <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform duration-200" size={20} />
            </Button>

            {/* LinkedIn Button */}
            <Button
              onClick={handleLinkedInClick}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 transition-all duration-200 font-medium px-8 py-4 rounded-full text-lg group min-w-[200px]"
            >
              <Linkedin className="mr-3 group-hover:scale-110 transition-transform duration-200" size={20} />
              {t('contact.linkedin')}
              <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform duration-200" size={20} />
            </Button>

            {/* CV Download Button */}
            <Button
              onClick={handleCVDownload}
              variant="ghost"
              className="text-white/80 hover:text-white hover:bg-white/5 transition-all duration-200 font-medium px-8 py-4 rounded-full text-lg group min-w-[200px]"
            >
              <Download className="mr-3 group-hover:scale-110 transition-transform duration-200" size={20} />
              {t('contact.downloadCV')}
              <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform duration-200" size={20} />
            </Button>
          </motion.div>

          {/* Contact Info Card */}
          <motion.div
            variants={itemVariants}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 max-w-2xl mx-auto"
          >
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white">
                Informações de Contato
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-white/80">
                <div>
                  <p className="font-medium">Email:</p>
                  <p className="text-sm">alinetorresatr94@gmail.com</p>
                </div>
                <div>
                  <p className="font-medium">LinkedIn:</p>
                  <p className="text-sm">alinedigitalinnovation</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Decorative elements */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;


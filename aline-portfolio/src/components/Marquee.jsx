import { useTranslation } from 'react-i18next';

const Marquee = () => {
  const { t } = useTranslation();
  const skills = t('marquee.skills');

  return (
    <section className="py-16 bg-gradient-to-r from-[#1a1f2e] via-[#0b0e14] to-[#1a1f2e] overflow-hidden">
      <div className="relative">
        {/* Gradient overlays for smooth fade effect */}
        <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#0b0e14] to-transparent z-10"></div>
        <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#0b0e14] to-transparent z-10"></div>
        
        {/* Scrolling content */}
        <div className="flex animate-marquee whitespace-nowrap">
          {/* First set of skills */}
          <div className="flex items-center space-x-8 text-2xl md:text-3xl font-medium text-white/80">
            {skills.split(' • ').map((skill, index) => (
              <span key={index} className="flex items-center space-x-8">
                <span className="hover:text-white transition-colors duration-300">
                  {skill}
                </span>
                {index < skills.split(' • ').length - 1 && (
                  <span className="text-white/40">•</span>
                )}
              </span>
            ))}
          </div>
          
          {/* Duplicate for seamless loop */}
          <div className="flex items-center space-x-8 text-2xl md:text-3xl font-medium text-white/80 ml-8">
            <span className="text-white/40">•</span>
            {skills.split(' • ').map((skill, index) => (
              <span key={`dup-${index}`} className="flex items-center space-x-8">
                <span className="hover:text-white transition-colors duration-300">
                  {skill}
                </span>
                {index < skills.split(' • ').length - 1 && (
                  <span className="text-white/40">•</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Marquee;


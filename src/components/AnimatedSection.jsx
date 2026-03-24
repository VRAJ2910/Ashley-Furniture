import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function AnimatedSection({ 
  children, 
  animation = 'fadeInUp',
  delay = 0,
  className = '',
  once = true 
}) {
  const [ref, isVisible] = useScrollAnimation({ once, threshold: 0.1 });

  const animationClasses = {
    fadeInUp: 'opacity-0 translate-y-10',
    fadeIn: 'opacity-0',
    slideInLeft: 'opacity-0 -translate-x-10',
    slideInRight: 'opacity-0 translate-x-10',
    scaleIn: 'opacity-0 scale-95',
    slideInUp: 'opacity-0 translate-y-20',
  };

  const visibleClasses = {
    fadeInUp: 'opacity-100 translate-y-0',
    fadeIn: 'opacity-100',
    slideInLeft: 'opacity-100 translate-x-0',
    slideInRight: 'opacity-100 translate-x-0',
    scaleIn: 'opacity-100 scale-100',
    slideInUp: 'opacity-100 translate-y-0',
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? visibleClasses[animation] : animationClasses[animation]
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

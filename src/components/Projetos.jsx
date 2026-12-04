import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import projetos from '../data/projetos';

const categories = ['Todos', 'IA / SaaS', 'Web', 'QA / Automação', 'Jogos', 'Dados'];

export default function Projetos() {
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(3);
  const touchStartX = useRef(0);

  const filtered =
    activeFilter === 'Todos'
      ? projetos
      : projetos.filter((p) => {
          if (activeFilter === 'Web') return p.categoria.includes('Web');
          if (activeFilter === 'QA / Automação') {
            return p.categoria.includes('QA') || p.categoria.includes('Automação');
          }
          return p.categoria === activeFilter;
        });

  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 768) {
        setSlidesPerView(1);
      } else if (window.innerWidth < 1024) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(3);
      }
    };
    updateSlides();
    window.addEventListener('resize', updateSlides);
    return () => window.removeEventListener('resize', updateSlides);
  }, []);

  const maxIndex = Math.max(0, filtered.length - slidesPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);

  const handleSelectFilter = (cat) => {
    setActiveFilter(cat);
    setCurrentIndex(0);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section id="projetos" className="py-20 px-6 max-w-6xl mx-auto">
      {/* Section Title */}
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">
          Portfólio em Destaque
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
          Projetos Reais
        </h2>
        <div className="mx-auto w-24 h-1 rounded-full bg-gradient-to-r from-accent via-purple-500 to-pink-500" />
      </motion.div>

      {/* Category Filter */}
      <motion.div
        className="flex flex-wrap justify-center gap-2.5 mb-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleSelectFilter(cat)}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 cursor-pointer
              ${
                activeFilter === cat
                  ? 'bg-accent text-white shadow-lg shadow-accent/25'
                  : 'bg-dark-card border border-dark-border text-gray-400 hover:border-accent hover:text-gray-200'
              }`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Studio Go-style Carousel */}
      {filtered.length > 0 ? (
        <div
          className="relative"
          aria-roledescription="carousel"
          aria-label="Carrossel de Projetos"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const diff = touchStartX.current - e.changedTouches[0].clientX;
            if (diff > 45) nextSlide();
            if (diff < -45) prevSlide();
          }}
        >
          {/* Viewport */}
          <div className="overflow-hidden py-2">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${(safeIndex * 100) / filtered.length}%)`,
                width: `${(filtered.length * 100) / slidesPerView}%`,
              }}
            >
              {filtered.map((project) => (
                <div
                  key={project.id}
                  className="px-3"
                  style={{ width: `${100 / filtered.length}%` }}
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>

          {/* Controls: Arrows + Dots (estilo Studio GO) */}
          {maxIndex > 0 && (
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Projeto anterior"
                className="w-10 h-10 rounded-full bg-dark-card border border-dark-border text-gray-300
                           hover:border-accent hover:text-white flex items-center justify-center
                           transition-all duration-200 cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Ir para slide ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      safeIndex === idx
                        ? 'w-7 bg-accent'
                        : 'w-2.5 bg-dark-border hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Próximo projeto"
                className="w-10 h-10 rounded-full bg-dark-card border border-dark-border text-gray-300
                           hover:border-accent hover:text-white flex items-center justify-center
                           transition-all duration-200 cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      ) : (
        <p className="text-center text-text-secondary mt-10">
          Nenhum projeto encontrado nesta categoria.
        </p>
      )}
    </section>
  );
}

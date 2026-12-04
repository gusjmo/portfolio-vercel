import { ExternalLink, Play, Star } from 'lucide-react';

export default function ProjectCard({ project }) {
  const { titulo, nome, imagem, descricao, stack, categoria, cor, github, demo, destaque } =
    project;

  const displayTitle = titulo || nome;

  return (
    <article
      className="group h-full flex flex-col bg-dark-card/85 backdrop-blur-sm border border-dark-border rounded-2xl
                 overflow-hidden transition-all duration-300
                 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/10 hover:border-accent/50"
    >
      {/* Project Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-dark-bg border-b border-dark-border/60">
        {imagem ? (
          <img
            src={imagem}
            alt={displayTitle}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-white/70 font-semibold"
            style={{
              background: `linear-gradient(135deg, ${cor || '#6366f1'}33, #0b0f19)`,
            }}
          >
            {displayTitle}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-dark-card/80 via-transparent to-transparent pointer-events-none" />

        {/* Top Accent Bar */}
        <div
          className="absolute top-0 left-0 right-0 h-[3px]"
          style={{
            background: `linear-gradient(90deg, ${cor || '#6366f1'}, ${cor || '#6366f1'}88, transparent)`,
          }}
        />

        {/* Floating Badges (estilo Studio GO: categoria no canto inferior esquerdo, destaque no superior direito) */}
        <span
          className="absolute left-3 bottom-3 text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full backdrop-blur-md"
          style={{
            backgroundColor: 'rgba(11, 15, 25, 0.85)',
            color: cor || '#a5b4fc',
            border: `1px solid ${cor || '#6366f1'}66`,
          }}
        >
          {categoria}
        </span>
        {destaque && (
          <span
            className="absolute top-3 right-3 flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full text-amber-300 border border-amber-400/50 backdrop-blur-md"
            style={{ backgroundColor: 'rgba(11, 15, 25, 0.85)' }}
          >
            <Star size={12} className="fill-amber-400" />
            Destaque
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent transition-colors">
          {displayTitle}
        </h3>

        <p className="text-text-secondary text-sm line-clamp-3 mb-4 leading-relaxed flex-1">
          {descricao}
        </p>

        {/* Stack Chips */}
        {stack && stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="bg-dark-bg/60 rounded-full px-2.5 py-0.5 text-xs text-gray-300 border border-dark-border/60"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-3 border-t border-dark-border/50 mt-auto">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-accent
                         border border-dark-border rounded-lg px-3 py-1.5
                         hover:border-accent/50 transition-all duration-200"
            >
              <ExternalLink size={13} />
              GitHub
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-white bg-accent/90 hover:bg-accent
                         rounded-lg px-3 py-1.5 shadow-sm shadow-accent/20 transition-all duration-200"
            >
              <Play size={13} />
              Ver Projeto
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

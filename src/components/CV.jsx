import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  Mail,
  Briefcase,
  GraduationCap,
  Award,
  Languages,
  Code2,
  FolderGit2,
  User,
  ExternalLink,
} from 'lucide-react';

/* ── Inline SVG icons for social platforms (not available in lucide-react) ── */
const GithubIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedinIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const skills = [
  'Python',
  'Flask',
  'JavaScript',
  'TypeScript',
  'React',
  'Node.js',
  'APIs RESTful',
  'Pytest',
  'TDD / SDD',
  'CI/CD (GitHub Actions)',
  'LLMs & Prompt Eng.',
  'Postman',
  'Tailwind / Bootstrap',
  'Git / GitHub',
];

export default function CV() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="cv"
      ref={sectionRef}
      className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-dark-bg"
    >
      {/* ── Section title ── */}
      <motion.div
        className="text-center mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">Currículo</h2>
        <div className="mt-3 mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-accent to-accent-light" />
      </motion.div>

      {/* ── CV Card ── */}
      <motion.div
        className="max-w-4xl mx-auto bg-dark-card/60 backdrop-blur border border-dark-border rounded-2xl p-6 sm:p-8 md:flex gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        custom={1}
      >
        {/* ────── Left Column ────── */}
        <div className="md:w-3/5 space-y-8 text-left">
          {/* Resumo */}
          <motion.div variants={fadeUp} custom={2}>
            <SectionHeading icon={<User size={18} />} title="Resumo Profissional" />
            <p className="text-text-secondary text-sm leading-relaxed">
              Desenvolvedor Full Stack com foco em desenvolvimento web moderno, criação de APIs REST e testes automatizados. Trabalho com o ecossistema Python (Flask), JavaScript/TypeScript e React, aplicando IA e automação para resolver problemas reais de negócio.
            </p>
            <p className="text-text-secondary text-sm leading-relaxed mt-2">
              Graduando em Análise e Desenvolvimento de Sistemas pela <strong>Faculdade Impacta</strong>, unindo base teórica sólida à prática diária na <strong>AZ1 Agência Digital</strong> e em produtos próprios como o <strong>JobFit AI</strong>.
            </p>
          </motion.div>

          {/* Experiência / Projetos Técnicos */}
          <motion.div variants={fadeUp} custom={3}>
            <SectionHeading icon={<Briefcase size={18} />} title="Experiência Profissional" />
            <div className="space-y-6">
              {/* AZ1 Agência Digital */}
              <div className="border-l-2 border-accent/40 pl-4 ml-1">
                <h4 className="text-text-primary font-semibold text-sm">
                  Desenvolvedor Full Stack —{' '}
                  <span className="text-accent">AZ1 Agência Digital</span>
                </h4>
                <span className="text-xs text-text-secondary">Dez de 2025 — Atual</span>
                <ul className="mt-2 space-y-1.5 text-text-secondary text-xs sm:text-sm list-disc list-inside">
                  <li>
                    <strong className="text-text-primary">JobFit AI:</strong> SaaS próprio para matching de vagas e otimização de currículos com LLMs e backend Python/Flask.
                  </li>
                  <li>
                    <strong className="text-text-primary">Studio Go Interiores:</strong> entrega de landing page com foco em geração de leads, SEO técnico e performance.
                  </li>
                  <li>
                    <strong className="text-text-primary">QA &amp; DevOps:</strong> suítes de testes em Pytest (JWT, CRUD, schemas) e esteiras CI/CD com GitHub Actions.
                  </li>
                  <li>
                    <strong className="text-text-primary">Consultoria Técnica:</strong> levantamento de requisitos, modelagem funcional e entregas ágeis.
                  </li>
                </ul>
              </div>

              {/* Experiência Anterior */}
              <div className="border-l-2 border-accent/40 pl-4 ml-1">
                <h4 className="text-text-primary font-semibold text-sm">
                  Operações, Logística, Dados &amp; Vendas Consultivas
                </h4>
                <span className="text-xs text-text-secondary">2010 — 2021 (Unival, Modax, Softex, Brancaleone)</span>
                <ul className="mt-2 space-y-1.5 text-text-secondary text-xs sm:text-sm list-disc list-inside">
                  <li><strong className="text-text-primary">Unival Válvulas (2019–2021):</strong> controle de inventário (+800 mil peças / 500 variações) em CRM/ERP e pedidos corporativos críticos.</li>
                  <li><strong className="text-text-primary">Modax Comércio Exterior (2017–2018):</strong> estruturação e higienização de 10.000+ itens (SKU e dados fiscais) em CRM e e-commerce.</li>
                  <li><strong className="text-text-primary">Softex Estofados (2013–2017):</strong> atendimento consultivo a 500+ clientes e R$ 80 mil+ em vendas brutas em um quadrimestre.</li>
                  <li><strong className="text-text-primary">Imobiliária Brancaleone (2010–2011):</strong> controle financeiro/cadastral de ~100 clientes e rotinas administrativas.</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Formação */}
          <motion.div variants={fadeUp} custom={5}>
            <SectionHeading icon={<GraduationCap size={18} />} title="Formação Acadêmica" />
            <div className="space-y-4">
              <div className="border-l-2 border-accent/40 pl-4 ml-1">
                <h4 className="text-text-primary font-semibold text-sm">
                  Análise e Desenvolvimento de Sistemas
                </h4>
                <p className="text-text-secondary text-sm">Faculdade Impacta Tecnologia</p>
                <span className="text-xs text-text-secondary">Fev. 2023 — Jun. 2026 (Cursando)</span>
              </div>
              <div className="border-l-2 border-accent/40 pl-4 ml-1">
                <h4 className="text-text-primary font-semibold text-sm">
                  Tecnologia em Redes de Computadores
                </h4>
                <p className="text-text-secondary text-sm">Faculdade Eniac</p>
                <span className="text-xs text-text-secondary">2010 — 2013</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ────── Right Column ────── */}
        <div className="md:w-2/5 mt-8 md:mt-0 space-y-8 text-left">
          {/* Competências */}
          <motion.div variants={fadeUp} custom={3}>
            <SectionHeading icon={<Code2 size={18} />} title="Competências" />
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Certificações */}
          <motion.div variants={fadeUp} custom={4}>
            <SectionHeading icon={<Award size={18} />} title="Certificações" />
            <ul className="space-y-1.5 text-xs sm:text-sm text-text-secondary list-disc list-inside">
              <li>Desafios de Projetos: Crie Um Portfólio Vencedor</li>
              <li>Acelere sua Aprendizagem com IA: NotebookLM</li>
              <li>Onboarding + IA para Acelerar o Desenvolvimento</li>
              <li>Utilizando Copilotos de Desenvolvimento de Software</li>
              <li>Conhecendo a Linguagem de Programação Python</li>
            </ul>
          </motion.div>

          {/* Idiomas */}
          <motion.div variants={fadeUp} custom={5}>
            <SectionHeading icon={<Languages size={18} />} title="Idiomas" />
            <ul className="space-y-1 text-sm text-text-secondary">
              <li>
                Português —{' '}
                <span className="text-text-primary font-medium">Nativo</span>
              </li>
              <li>
                Inglês —{' '}
                <span className="text-text-primary font-medium">Limited Working (Intermediário)</span>
              </li>
            </ul>
          </motion.div>

          {/* Contato */}
          <motion.div variants={fadeUp} custom={6}>
            <SectionHeading icon={<Mail size={18} />} title="Contato" />
            <ul className="space-y-3 text-sm">
              <ContactRow
                icon={<Mail size={14} />}
                href="mailto:gto12233@gmail.com"
                label="gto12233@gmail.com"
              />
              <ContactRow
                icon={<GithubIcon size={14} />}
                href="https://github.com/gusjmo"
                label="github.com/gusjmo"
                external
              />
              <ContactRow
                icon={<LinkedinIcon size={14} />}
                href="https://www.linkedin.com/in/gusjmo/"
                label="linkedin.com/in/gusjmo"
                external
              />
            </ul>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Floating download button ── */}
      <AnimatePresence>
        {visible && (
          <motion.a
            href="/GujmoCV.pdf"
            download="GujmoCV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-8 right-8 z-50 group flex items-center gap-2 bg-accent text-white rounded-full p-4 shadow-lg shadow-accent/25 hover:scale-110 transition-transform"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            title="Baixar PDF do CV"
          >
            <Download size={20} />
            <span className="max-w-0 overflow-hidden group-hover:max-w-[8rem] transition-all duration-300 text-sm font-semibold whitespace-nowrap">
              Baixar CV PDF
            </span>
          </motion.a>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ── Helper components ── */

function SectionHeading({ icon, title }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-accent">{icon}</span>
      <h3 className="text-text-primary font-semibold text-base">{title}</h3>
    </div>
  );
}

function ContactRow({ icon, href, label, external }) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="flex items-center gap-2 text-text-secondary hover:text-accent transition-colors"
      >
        <span className="text-accent/80">{icon}</span>
        {label}
      </a>
    </li>
  );
}

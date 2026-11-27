import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  SiReact, SiNextdotjs, SiJavascript, SiTypescript, SiHtml5, SiCss3, SiTailwindcss,
  SiNodedotjs, SiExpress, SiSpringboot, SiPhp, SiPython,
  SiPostgresql, SiMysql, SiMongodb, SiFirebase, SiSupabase, SiFlutter, SiExpo,
  SiGit, SiDocker, SiAmazonwebservices as SiAmazonaws, SiGitlab, SiFigma,
  SiGithub, SiGo, SiGin, SiNestjs
} from 'react-icons/si';
import { FaCode, FaDatabase, FaBoxes } from 'react-icons/fa';
import { motion, useInView, useMotionValue, useSpring, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Wipe, Blur, RuleReveal } from '../components/Reveal';
import Magnetic from '../components/Magnetic';

const EASE = [0.16, 1, 0.3, 1];

/* ─── Measured value. Counts once, when it is first seen. ─────────────── */
const Counter = ({ target, suffix = '', prefix = '' }) => {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: 1400, bounce: 0 });
  const [display, setDisplay] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      setDisplay(target);
      return undefined;
    }
    if (inView) motionVal.set(target);
    return undefined;
  }, [inView, motionVal, target, reduce]);

  useEffect(() => {
    if (reduce) return undefined;
    return spring.on('change', (v) => setDisplay(Math.round(v)));
  }, [spring, reduce]);

  return (
    <span ref={ref} className="tnum">
      {prefix}
      {display}
      {suffix}
    </span>
  );
};

/* ─── Section heading: hairline, display title, and a real fact. ──────── */
const SectionHead = ({ title, note }) => (
  <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-line pt-6">
    <Wipe>
      <h2 className="font-display text-headline text-frost">{title}</h2>
    </Wipe>
    {note && <span className="font-mono text-micro uppercase tracking-[0.14em] text-muted">{note}</span>}
  </div>
);

const stats = [
  { value: 4, suffix: '+', label: 'Años construyendo software' },
  { value: 10, suffix: '+', label: 'Proyectos entregados' },
  { value: 2, suffix: '', label: 'Apps publicadas en stores' },
  { value: 25, suffix: '%', prefix: '+', label: 'Aumento en ventas de sensores para Servicold' },
];

const services = [
  {
    icon: <FaCode aria-hidden="true" />,
    title: 'Productos web de punta a punta',
    desc: 'Interfaces con React y TypeScript conectadas a APIs, autenticación y flujos de negocio completos.',
  },
  {
    icon: <FaDatabase aria-hidden="true" />,
    title: 'APIs y persistencia',
    desc: 'Servicios REST con Node.js/NestJS, Go o Spring Boot; datos relacionales, roles y autenticación.',
  },
  {
    icon: <FaBoxes aria-hidden="true" />,
    title: 'Entrega en producción',
    desc: 'Docker, AWS y CI/CD para llevar funcionalidades del desarrollo a producción y mantenerlas.',
  },
];

const skills = [
  {
    category: 'Frontend',
    technologies: [
      { name: 'React', icon: <SiReact />, color: '#61DAFB' },
      { name: 'Next.js', icon: <SiNextdotjs />, color: '#FFFFFF' },
      { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
      { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
      { name: 'Tailwind', icon: <SiTailwindcss />, color: '#06B6D4' },
      { name: 'HTML5', icon: <SiHtml5 />, color: '#E34F26' },
      { name: 'CSS3', icon: <SiCss3 />, color: '#1572B6' },
    ],
  },
  {
    category: 'Backend',
    technologies: [
      { name: 'Node.js', icon: <SiNodedotjs />, color: '#5FA04E' },
      { name: 'NestJS', icon: <SiNestjs />, color: '#E0234E' },
      { name: 'Go', icon: <SiGo />, color: '#4DD0E1' },
      { name: 'Gin', icon: <SiGin />, color: '#4DD0E1' },
      { name: 'Spring Boot', icon: <SiSpringboot />, color: '#6DB33F' },
      { name: 'Express', icon: <SiExpress />, color: '#AAAAAA' },
      { name: 'PHP', icon: <SiPhp />, color: '#777BB4' },
      { name: 'Python', icon: <SiPython />, color: '#3776AB' },
    ],
  },
  {
    category: 'Datos',
    technologies: [
      { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#4169E1' },
      { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' },
      { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
      { name: 'Firebase', icon: <SiFirebase />, color: '#FFCA28' },
      { name: 'Supabase', icon: <SiSupabase />, color: '#3ECF8E' },
    ],
  },
  {
    category: 'Móvil',
    technologies: [
      { name: 'React Native', icon: <SiReact />, color: '#61DAFB' },
      { name: 'Expo', icon: <SiExpo />, color: '#AAAAAA' },
      { name: 'Flutter', icon: <SiFlutter />, color: '#027DFD' },
    ],
  },
  {
    category: 'DevOps',
    technologies: [
      { name: 'Docker', icon: <SiDocker />, color: '#2496ED' },
      { name: 'AWS', icon: <SiAmazonaws />, color: '#FF9900' },
      { name: 'Git', icon: <SiGit />, color: '#F05032' },
      { name: 'GitHub', icon: <SiGithub />, color: '#CCCCCC' },
      { name: 'GitLab', icon: <SiGitlab />, color: '#FCA121' },
    ],
  },
  {
    category: 'Diseño',
    technologies: [
      { name: 'Figma', icon: <SiFigma />, color: '#F24E1E' },
      { name: 'Responsive design', icon: null, color: null },
      { name: 'Metodologías ágiles', icon: null, color: null },
    ],
  },
];

const experience = [
  {
    period: '2022 — hoy',
    title: 'Desarrollador independiente',
    company: 'Proyectos para clientes',
    highlights: [
      { name: 'PuntoEco Gestión', desc: 'API en NestJS y panel en React para stock, ventas y caja; 6 roles, CI/CD y despliegue en AWS.' },
      { name: 'TaskFlow', desc: 'App colaborativa con sincronización en tiempo real por debajo de 100 ms y soporte offline.' },
      { name: 'Servicold', desc: 'App y panel web con las mismas funciones para dispositivos digitales: estado en vivo, control remoto, historial filtrable y vinculación por QR o código.' },
      { name: 'Gestión App', desc: 'Sistema de gestión para PyMEs con inventario, ventas, caja y generación automática de PDFs.' },
    ],
  },
];

const education = [
  {
    degree: 'Ingeniería en Sistemas de Información',
    school: 'Universidad Tecnológica Nacional',
    period: '2019 — hoy',
    topics: [
      'Arquitecturas de software y diseño de APIs',
      'Modelado relacional y NoSQL',
      'POO, estructuras de datos y patrones SOLID',
      'Redes, sistemas operativos y arquitectura',
      'Metodologías ágiles y trabajo en equipo',
    ],
  },
];

/* ─── The hero's one orchestrated moment: the hairline draws, then the
   portrait unrolls from under it. While it stays on screen it drifts a
   touch slower than the page — the only depth cue on the site. Full
   color, no filter: the photo carries the page's only real chroma.
   Collapses for reduced-motion visitors. ───────────────────────────── */
const Portrait = () => {
  const reduce = useReducedMotion();
  const frameRef = React.useRef(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [22, -22]);

  return (
    <motion.div ref={frameRef} style={reduce ? undefined : { y }} className="lg:col-span-5">
      <motion.figure
        className="relative mx-auto w-[80%] max-w-[340px] lg:ml-auto lg:mr-0"
        initial={reduce ? false : { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.04 }}
        animate={reduce ? undefined : { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
        transition={{ duration: 1.05, delay: 0.75, ease: EASE }}
      >
        <div className="overflow-hidden border border-line bg-inset">
          <img
            src="/images/profile.png"
            alt="Ignacio Ibaigorria"
            width="640"
            height="800"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
        <figcaption className="mt-3 font-mono text-micro uppercase tracking-[0.14em] text-muted">
          Aplicaciones web y APIs
        </figcaption>
      </motion.figure>
    </motion.div>
  );
};

const Home = () => {
  const reduce = useReducedMotion();

  const rise = (delay) =>
    reduce
      ? {}
      : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 items-end gap-x-6 gap-y-12 pt-6 md:pt-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p
            {...rise(0.05)}
            className="font-mono text-micro uppercase tracking-[0.14em] text-muted"
          >
            Argentina
          </motion.p>

          <motion.h1
            {...rise(0.12)}
            className="mt-6 font-display text-display text-frost"
          >
            Ignacio
            <br />
            Ibaigorria
          </motion.h1>

          <motion.p {...rise(0.24)} className="mt-8 max-w-[46ch] font-display text-headline text-signal">
            Full Stack Developer
          </motion.p>

          <motion.p {...rise(0.32)} className="mt-6 max-w-measure text-lead text-muted">
            Desarrollo aplicaciones web con React, TypeScript, Node.js y PostgreSQL. Tengo experiencia
            construyendo interfaces, APIs y funcionalidades que llegan a producción.
          </motion.p>

          <motion.div {...rise(0.42)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Magnetic>
              <Link
                to="/projects"
                className="bg-signal px-7 py-3.5 text-small font-medium text-ink transition-colors duration-300 ease-out hover:bg-[#F0BC63]"
              >
                Ver proyectos
              </Link>
            </Magnetic>
            <a
              href="https://www.linkedin.com/in/ignacio-ibaigorria-08a9a9298/"
              target="_blank"
              rel="noopener noreferrer"
              className="link text-small"
            >
              Ver perfil de LinkedIn
            </a>
          </motion.div>
        </div>

        <Portrait />

        <div className="mt-4 lg:col-span-12">
          <RuleReveal delay={0.5} />
        </div>
      </section>

      {/* ── MEASURED OUTCOMES ────────────────────────────────────────── */}
      <section className="grid grid-cols-2 gap-x-6 gap-y-10 pt-10 md:grid-cols-4 md:pt-12">
        {stats.map((stat, i) => (
          <Blur key={stat.label} delay={i * 0.06}>
            <div className="font-display text-[2.25rem] font-medium leading-none text-frost sm:text-[2.75rem]">
              <Counter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
            </div>
            <p className="mt-3 max-w-[22ch] text-small text-muted">{stat.label}</p>
          </Blur>
        ))}
      </section>

      {/* ── SERVICIOS ────────────────────────────────────────────────── */}
      <section className="mt-20 md:mt-28">
        <SectionHead title="Desarrollo end-to-end" note="Web · APIs · Producción" />
        <ul className="mt-4 grid grid-cols-1 gap-x-8 border-b border-line md:grid-cols-3">
          {services.map((service, i) => (
            <Blur as="li" key={service.title} delay={i * 0.05}>
              <div className="border-t border-line py-9">
                <div className="flex items-center gap-3 text-signal">
                  <span className="text-lg leading-none">{service.icon}</span>
                  <h3 className="font-display text-title text-frost">{service.title}</h3>
                </div>
                <p className="mt-3 max-w-measure text-small text-muted">{service.desc}</p>
              </div>
            </Blur>
          ))}
        </ul>
      </section>

      {/* ── EXPERIENCIA ──────────────────────────────────────────────── */}
      <section className="mt-20 md:mt-28">
        <SectionHead title="Experiencia" note="2022 — hoy" />
        {experience.map((exp) => (
          <div key={exp.title} className="mt-12 grid grid-cols-1 gap-x-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Blur>
                <h3 className="font-display text-title text-frost">{exp.title}</h3>
                <p className="mt-1 text-small text-signal">{exp.company}</p>
                <p className="mt-4 font-mono text-micro uppercase text-muted">
                  {exp.period}
                </p>
              </Blur>
            </div>
            <div className="border-line-soft lg:col-span-8 lg:border-l lg:pl-10">
              <ul className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
                {exp.highlights.map((h, i) => (
                  <Blur as="li" key={h.name} delay={i * 0.05} className="border-t border-line pt-3">
                    <span className="text-small font-medium text-frost">{h.name}</span>
                    <p className="mt-1 text-small text-muted">{h.desc}</p>
                  </Blur>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* ── HABILIDADES ──────────────────────────────────────────────── */}
      <section className="mt-20 md:mt-28">
        <SectionHead title="Stack técnico" note="Tecnologías principales" />
        <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <Blur key={group.category} delay={i * 0.04}>
              <div>
                <h3 className="font-mono text-micro uppercase tracking-[0.14em] text-muted">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5">
                  {group.technologies.map((tech) => (
                    <li
                      key={tech.name}
                      className="group flex items-center gap-1.5 text-small text-frost"
                    >
                      {tech.icon && (
                        /* Full brand color at rest — the icons are the page's
                           chroma alongside the portrait. Hover only lifts them
                           2px; the color never changes. */
                        <span
                          className="text-[0.95rem] leading-none transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
                          style={{ color: tech.color }}
                          aria-hidden="true"
                        >
                          {tech.icon}
                        </span>
                      )}
                      <span className="font-mono text-[0.875rem]">{tech.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Blur>
          ))}
        </div>
      </section>

      {/* ── EDUCACIÓN ────────────────────────────────────────────────── */}
      <section className="mt-20 md:mt-28">
        <SectionHead title="Formación" note="En curso" />
        {education.map((ed) => (
          <React.Fragment key={ed.degree}>
            <Blur>
              <div className="mt-10 grid grid-cols-1 items-baseline gap-x-6 gap-y-3 lg:grid-cols-12">
                <h3 className="font-display text-headline text-frost lg:col-span-6">
                  {ed.degree}
                </h3>
                <p className="text-small text-signal lg:col-span-3">{ed.school}</p>
                <p className="font-mono text-micro uppercase text-muted lg:col-span-3 lg:text-right">
                  {ed.period}
                </p>
              </div>
            </Blur>
            <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-2 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-3">
              {ed.topics.map((topic, i) => (
                <Blur as="li" key={topic} delay={i * 0.04} className="text-small text-muted">
                  {topic}
                </Blur>
              ))}
            </ul>
          </React.Fragment>
        ))}
      </section>

      {/* ── CIERRE ───────────────────────────────────────────────────── */}
      <section className="mt-24 md:mt-32">
        <RuleReveal />
        <Wipe className="mt-10">
          <h2 className="max-w-[18ch] font-display text-headline text-frost md:text-[3.5rem] md:leading-[1.05]">
            ¿Tenés una idea o una oportunidad para conversar?
          </h2>
        </Wipe>
        <Blur className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Magnetic>
            <Link
              to="/contact"
              className="bg-signal px-7 py-3.5 text-small font-medium text-ink transition-colors duration-300 ease-out hover:bg-[#F0BC63]"
            >
              Contactame
            </Link>
          </Magnetic>
          <a href="mailto:ignacioibaigorria@gmail.com" className="link font-mono text-[0.875rem]">
            ignacioibaigorria@gmail.com
          </a>
        </Blur>
      </section>
    </div>
  );
};

export default Home;

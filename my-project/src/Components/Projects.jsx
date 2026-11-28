import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "../constants";
import { motion } from "framer-motion";

const staggerParent = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const fadeItem = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

// Deterministic 8x6 (48-tile) shuffled dissolve order matching the pixel-grid reveal
const PIXEL_ORDER = [
  14, 3, 29, 41, 8, 22, 36, 11,
  45, 19, 0, 33, 26, 7, 42, 16,
  5, 38, 12, 47, 21, 30, 2, 35,
  24, 9, 44, 17, 6, 39, 13, 28,
  32, 1, 20, 46, 10, 25, 40, 4,
  18, 37, 27, 15, 43, 31, 23, 34,
];

const ProjectMediaCard = ({ project }) => {
  const frameRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [pixelsCleared, setPixelsCleared] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => setPixelsCleared(true), 1500);
    return () => clearTimeout(timer);
  }, [isVisible]);

  const mediaContent = (
    <>
      <span className="work-gallery-screen">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          draggable={false}
          width={1680}
          height={920}
        />
      </span>
      {!pixelsCleared && (
        <span className="work-gallery-pixels" aria-hidden="true">
          {PIXEL_ORDER.map((order, idx) => (
            <i key={idx} style={{ "--pixel-order": order }} />
          ))}
        </span>
      )}
    </>
  );

  return (
    <div
      ref={frameRef}
      className={`work-gallery-frame ${isVisible ? "is-visible" : ""}`}
      style={{ "--work-tone": project.tone || "#1c1917" }}
    >
      {project.vercel ? (
        <a
          href={project.vercel}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
          className="work-gallery-media"
        >
          {mediaContent}
        </a>
      ) : (
        <div className="work-gallery-media">{mediaContent}</div>
      )}
    </div>
  );
};

const Projects = () => {
  return (
    <section className="py-24 px-6 lg:px-12">
      {/* HEADER */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-stone-300 to-gray-500 bg-clip-text text-transparent text-4xl text-center mb-16 tracking-tight"
      >
        Projects
      </motion.h2>

      {/* REDUCED SPACING ON SMALL SCREENS */}
      <div className="space-y-16 sm:space-y-24 lg:space-y-28">
        {PROJECTS.map((project, index) => (
          <div
            key={project.title}
            className={`flex flex-col lg:flex-row items-start gap-10 sm:gap-16 ${
              index % 2 !== 0 ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* IMAGE + VIEW BUTTON BLOCK */}
            <div className="w-full lg:w-1/2">
              <ProjectMediaCard project={project} />

              {project.vercel && (
                <div className="mt-5">
                  <a
                    href={project.vercel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-view-button"
                  >
                    <span className="work-view-pill">
                      <span className="work-word-window">
                        <span className="work-word-roll">
                          <span>View</span>
                          <span aria-hidden="true">View</span>
                        </span>
                      </span>
                    </span>
                  </a>
                </div>
              )}
            </div>

            {/* DETAILS */}
            <motion.div
              variants={staggerParent}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="flex-1 max-w-xl space-y-5"
            >
              <motion.h3
                variants={fadeItem}
                className="text-3xl font-semibold text-accent"
              >
                {project.title}
              </motion.h3>

              <motion.p
                variants={fadeItem}
                className="text-gray-300 leading-relaxed"
              >
                {project.description}
              </motion.p>

              {/* FEATURES */}
              {project.features && (
                <motion.ul
                  variants={staggerParent}
                  className="space-y-3.5 text-gray-400 text-sm"
                >
                  {project.features.map((feat, featIndex) => {
                    const isLast = featIndex === project.features.length - 1;
                    return (
                      <motion.li
                        key={feat}
                        variants={fadeItem}
                        className="relative pl-6 leading-relaxed"
                      >
                        {/* Timeline dot */}
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[0.45em] h-2 w-2 rounded-full bg-stone-400/75"
                        />
                        {/* Dotted connecting line */}
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="absolute left-[3px] top-[calc(0.45em+12px)] bottom-[calc(-1*(0.45em+10px))] border-l-2 border-dotted border-stone-400/35"
                          />
                        )}
                        <span>{feat}</span>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              )}

              {/* TECH STACK */}
              <motion.div variants={fadeItem} className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-stone-900 border border-gray-700 text-xs text-gray-300 px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

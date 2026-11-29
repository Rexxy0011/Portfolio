import { motion } from "framer-motion";
import { RiReactjsLine, RiNodejsLine } from "react-icons/ri";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiGit,
  SiGithub,
  SiVite,
  SiGreensock,
} from "react-icons/si";

const iconVariants = (duration) => ({
  initial: { y: -10, opacity: 0 },
  animate: {
    y: [10, -10],
    opacity: 1,
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const techStack = [
  {
    name: "React.js",
    icon: (
      <RiReactjsLine className="text-xl sm:text-2xl lg:text-3xl text-cyan-400" />
    ),
  },
  {
    name: "Next.js",
    icon: (
      <SiNextdotjs className="text-xl sm:text-2xl lg:text-3xl text-white" />
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <SiTailwindcss className="text-xl sm:text-2xl lg:text-3xl text-sky-400" />
    ),
  },
  {
    name: "GSAP",
    icon: (
      <SiGreensock className="text-xl sm:text-2xl lg:text-3xl text-green-400" />
    ),
  },
  {
    name: "Vite",
    icon: (
      <SiVite className="text-xl sm:text-2xl lg:text-3xl text-purple-400" />
    ),
  },
  {
    name: "Node.js",
    icon: (
      <RiNodejsLine className="text-xl sm:text-2xl lg:text-3xl text-green-500" />
    ),
  },
  {
    name: "Express.js",
    icon: (
      <SiExpress className="text-xl sm:text-2xl lg:text-3xl text-gray-300" />
    ),
  },
  {
    name: "MongoDB",
    icon: (
      <SiMongodb className="text-xl sm:text-2xl lg:text-3xl text-green-500" />
    ),
  },
  {
    name: "Git",
    icon: <SiGit className="text-xl sm:text-2xl lg:text-3xl text-orange-500" />,
  },
  {
    name: "GitHub",
    icon: (
      <SiGithub className="text-xl sm:text-2xl lg:text-3xl text-gray-200" />
    ),
  },
];

const Technologies = () => {
  return (
    <section className="relative py-12 sm:py-16 text-center ">
      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_70%)] pointer-events-none"></div>

      {/* Header */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className=" bg-gradient-to-r from-stone-400 to-stone-700 bg-clip-text text-transparent text-3xl sm:text-4xl mb-10 tracking-tight text-accent relative z-10"
      >
        Technology Stack
      </motion.h1>

      {/* Icon Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="flex flex-wrap justify-center gap-3 sm:gap-4 lg:gap-5 px-4 sm:px-6 relative z-10"
      >
        {techStack.map((tech, index) => (
          <motion.div
            key={index}
            variants={iconVariants(2.5 + index * 0.2)}
            initial="initial"
            animate="animate"
            whileHover={{ scale: 1.1, rotate: index % 2 === 0 ? 5 : -5 }}
            className="
              flex flex-col items-center gap-2 sm:gap-3
              p-4 sm:p-6
              rounded-2xl sm:rounded-3xl
              bg-[#1a1a1a]/40 backdrop-blur-xl
              border border-neutral-800 hover:border-accent/50
              shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:shadow-[0_0_25px_rgba(212,175,55,0.15)]
              transition-colors duration-300 cursor-pointer
            "
          >
            {tech.icon}
            <p className="text-[10px] sm:text-xs md:text-sm font-medium text-gray-400 mt-2 tracking-wide font-sans">
              {tech.name}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Technologies;

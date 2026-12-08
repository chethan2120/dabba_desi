import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

const logoSrc = `${import.meta.env.BASE_URL}images/brand/dabba-desi-primary.png`;

type IntroAnimationProps = {
  onDone: () => void;
};

const sparks = [
  { className: "left-[8%] top-[18%] h-4 w-4 bg-haldi", delay: 0.15, rotate: -18 },
  { className: "right-[10%] top-[16%] h-5 w-5 bg-tomato", delay: 0.28, rotate: 16 },
  { className: "left-[12%] bottom-[18%] h-3.5 w-3.5 bg-tomato", delay: 0.22, rotate: 12 },
  { className: "right-[14%] bottom-[20%] h-4 w-4 bg-haldi", delay: 0.34, rotate: -14 },
];

export function IntroAnimation({ onDone }: IntroAnimationProps) {
  const reduce = useReducedMotion() === true;
  const finished = useRef(false);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    onDone();
  };

  useEffect(() => {
    const endTimer = window.setTimeout(finish, reduce ? 900 : 3600);
    const safety = window.setTimeout(finish, 7000);
    return () => {
      window.clearTimeout(endTimer);
      window.clearTimeout(safety);
    };
    // finish is stable enough for this one-shot sequence
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[80] overflow-hidden bg-cream"
      role="dialog"
      aria-label="Dabba Desi introduction"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.span
        className="absolute -left-10 top-8 h-32 w-32 rounded-full bg-tomato sm:h-40 sm:w-40"
        initial={{ x: -160, scale: 0.2, rotate: -24 }}
        animate={{ x: 0, scale: 1, rotate: 10 }}
        transition={{ type: "spring", stiffness: 170, damping: 14 }}
        aria-hidden
      />
      <motion.span
        className="absolute top-14 right-4 h-16 w-16 rounded-[1.4rem] bg-haldi sm:h-24 sm:w-24"
        initial={{ y: -160, rotate: 28 }}
        animate={{ y: 0, rotate: 12 }}
        transition={{ type: "spring", stiffness: 190, damping: 13, delay: 0.08 }}
        aria-hidden
      />
      <motion.span
        className="absolute bottom-12 left-6 h-14 w-14 rounded-full bg-haldi sm:h-20 sm:w-20"
        initial={{ y: 140, scale: 0 }}
        animate={{ y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 210, damping: 14, delay: 0.16 }}
        aria-hidden
      />
      <motion.span
        className="absolute right-8 bottom-16 h-20 w-20 rounded-full bg-tomato sm:h-28 sm:w-28"
        initial={{ x: 160, scale: 0.3 }}
        animate={{ x: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 170, damping: 15, delay: 0.12 }}
        aria-hidden
      />

      {sparks.map((spark) => (
        <motion.span
          key={spark.className}
          className={`absolute rounded-full ${spark.className}`}
          initial={{ scale: 0, rotate: spark.rotate }}
          animate={reduce ? { scale: 1 } : { scale: [0, 1.2, 1], y: [12, -6, 0] }}
          transition={{ type: "spring", stiffness: 260, damping: 12, delay: spark.delay }}
          aria-hidden
        />
      ))}

      <div className="relative z-10 flex h-full items-center justify-center px-5">
        <motion.div
          className="relative"
          initial={reduce ? false : { opacity: 0, scale: 0.55, rotate: -8, y: 36 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 14, delay: reduce ? 0 : 0.18 }}
        >
          <motion.span
            className="absolute -top-3 right-[12%] h-3 w-10 origin-left rounded-full bg-tomato"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1, rotate: -28 }}
            transition={{ type: "spring", stiffness: 280, damping: 14, delay: 0.55 }}
            aria-hidden
          />
          <motion.span
            className="absolute top-6 -right-2 h-3 w-8 origin-left rounded-full bg-tomato"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1, rotate: 18 }}
            transition={{ type: "spring", stiffness: 280, damping: 14, delay: 0.68 }}
            aria-hidden
          />
          <motion.span
            className="absolute top-[42%] -left-3 h-2.5 w-7 origin-right rounded-full bg-haldi"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1, rotate: -24 }}
            transition={{ type: "spring", stiffness: 280, damping: 14, delay: 0.62 }}
            aria-hidden
          />
          <motion.img
            src={logoSrc}
            alt="Dabba Desi"
            width={863}
            height={564}
            className="h-auto w-[min(88vw,34rem)] object-contain drop-shadow-[0_16px_0_rgba(33,28,25,0.08)]"
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
          />
        </motion.div>
      </div>

      <button
        type="button"
        onClick={finish}
        className="absolute top-4 right-4 z-20 min-h-12 rounded-full border-2 border-charcoal bg-white px-4 text-sm font-bold text-charcoal shadow-[0_4px_0_#211C19] hover:-translate-y-0.5"
      >
        Skip intro
      </button>
    </motion.div>
  );
}

export function shouldPlayIntro() {
  return typeof window !== "undefined";
}

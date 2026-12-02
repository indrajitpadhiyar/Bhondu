import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const CURTAIN_EASE = [0.77, 0, 0.175, 1];

const Loader = ({ finishLoading }) => {
  const isIntro = typeof finishLoading === 'function';

  useEffect(() => {
    if (!isIntro) return;

    document.body.style.overflow = 'hidden';

    const finishTimer = setTimeout(() => {
      finishLoading();
    }, 800);

    return () => {
      document.body.style.overflow = '';
      clearTimeout(finishTimer);
    };
  }, [finishLoading, isIntro]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 1,
        transition: { duration: 0.45, ease: CURTAIN_EASE },
      }}
      className="fixed inset-0 z-[9999] pointer-events-none flex items-center justify-center overflow-hidden"
    >
      {/* Top Split Curtain */}
      <motion.div
        initial={{ y: 0 }}
        exit={{
          y: '-100%',
          transition: { duration: 0.45, ease: CURTAIN_EASE },
        }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#0c0c0e] border-b border-zinc-800/60"
      />

      {/* Bottom Split Curtain */}
      <motion.div
        initial={{ y: 0 }}
        exit={{
          y: '100%',
          transition: { duration: 0.45, ease: CURTAIN_EASE },
        }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0c0c0e] border-t border-zinc-800/60"
      />

      {/* Center Minimalist Brand + Progress Bar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{
          opacity: 1,
          scale: 1,
          transition: { duration: 0.25, ease: 'easeOut' },
        }}
        exit={{
          opacity: 0,
          scale: 0.96,
          transition: { duration: 0.2, ease: 'easeIn' },
        }}
        className="relative z-10 flex flex-col items-center px-6"
      >
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#e8fc08] animate-pulse" />
          <h1 className="font-logo text-2xl sm:text-3xl font-bold text-zinc-100 uppercase select-none tracking-[0.42em] pl-[0.42em]">
            BHONDU
          </h1>
        </div>

        {/* Sleek Progress Track */}
        <div className="mt-5 w-44 sm:w-56 h-[2px] bg-zinc-800 rounded-full overflow-hidden">
          {isIntro ? (
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-[#e8fc08]"
            />
          ) : (
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '200%' }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-1/2 bg-[#e8fc08]"
            />
          )}
        </div>

        <p className="mt-3 text-[9px] text-zinc-400 tracking-[0.45em] pl-[0.45em] uppercase select-none font-medium">
          Built Different
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Loader;

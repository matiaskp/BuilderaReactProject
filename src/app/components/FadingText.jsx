"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TEXTS = ['Nearby: 🎈 BOXPARK', 'Nearby: 🎈 CITY ONE', 'Nearby: 🎈 CITY TWO'];

export default function FadingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() =>
      setIndex(i => i + 1), 3000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <span style={{ display: "inline-block", minHeight: "1em" }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
        >
          {TEXTS[index % TEXTS.length]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

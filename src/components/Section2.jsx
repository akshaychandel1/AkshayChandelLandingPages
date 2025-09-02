import React, { useRef } from 'react';
import './Section2.css';
import { motion, useInView } from 'framer-motion';

const Section2 = () => {
  const ref = useRef();
  const isInView = useInView(ref, {
    once: true,
    amount: 0.6, 
  });
  
  return (
    <div className="section2" ref={ref}>
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        I craft scalable web apps and AI solutions with clean code and modern tech.</motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
      >
        From industry-grade platforms at C-DAC to personal AI projects, my goal is to craft reliable, efficient, and impactful digital experiences.
      
      </motion.p>
    </div>
  );
};

export default Section2;

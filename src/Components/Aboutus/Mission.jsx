import React, { useRef } from "react";
import { motion, useInView } from "framer-motion"; // eslint-disable-line
import "./Mission.css";

const MissionVision = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.3 });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const cardVariantsRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const shapeVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 0.1,
      scale: 1,
      transition: {
        duration: 1.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="mvvn-section" ref={sectionRef}>
      {/* Animated Background Shapes */}
      <motion.div 
        className="mvvn-shape shape-1"
        variants={shapeVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ delay: 0.2 }}
      />
      <motion.div 
        className="mvvn-shape shape-2"
        variants={shapeVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ delay: 0.4 }}
      />
      <motion.div 
        className="mvvn-shape shape-3"
        variants={shapeVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ delay: 0.6 }}
      />

      <div className="mvvn-container">
        {/* Section Header */}
        <motion.div 
          className="mvvn-header"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.span 
            className="mvvn-subtitle"
            variants={itemVariants}
          >
            Our Core Values
          </motion.span>

          <motion.h2
            variants={itemVariants}
          >
            Mission & <span>Vision</span>
          </motion.h2>

          <motion.p 
            className="mvvn-intro"
            variants={itemVariants}
          >
            Guiding principles that drive our commitment to quality, innovation,
            and customer satisfaction.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div 
          className="mvvn-cards"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            className="mvvn-card"
            variants={cardVariants}
            whileHover={{ 
              scale: 1.05,
              y: -10,
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div 
              className="mvvn-icon"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <i className="fas fa-bullseye"></i>
            </motion.div>
            <div className="mvvn-text">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                Our <span style={{color:"gold"}}>Mission</span>
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
              >
                To source and deliver high-quality food products that promote health, value, and trust. We strive to build long-term partnerships, ensure excellence in every process, and meet the evolving needs of consumers across local and international markets.
              </motion.p>
            </div>
          </motion.div>

          <motion.div
            className="mvvn-card"
            variants={cardVariantsRight}
            whileHover={{ 
              scale: 1.05,
              y: -10,
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div 
              className="mvvn-icon"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <i className="fas fa-globe"></i>
            </motion.div>
            <div className="mvvn-text">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                Our <span style={{color:"gold"}}>Vision</span>
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
              >
                To be a leading global food trading company recognized for quality, reliability, and innovation — connecting markets across continents while ensuring excellence, sustainability, and customer satisfaction in every product we deliver.
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionVision;
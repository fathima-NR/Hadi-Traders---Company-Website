import React, { useEffect, useRef, useState } from "react";
import "./Counter.css";

const CounterSection = () => {
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);
  
  const counters = [
    { label: "Products Offered", value: 30 },
    { label: "Happy Clients", value: 120 },
    { label: "Global Expert Reach", value: 20 },
    { label: "Years of Experience", value: 1 },
  ];

  // Intersection Observer to trigger count when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStartCount(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    
    return () => observer.disconnect();
  }, []);

  return (
    <section className="counter-section" ref={sectionRef}>
      {/* Floating gold blocks - Now visible on white background */}
      <div className="gold-block block-1"></div>
      <div className="gold-block block-2"></div>
      <div className="gold-block block-3"></div>
      <div className="gold-block block-4"></div>
      
      <div className="container">
        <div className="counters-row">
          {counters.map((counter, index) => (
            <div className="counter-card" key={index}>
              <h3>
                {startCount ? (
                  <CountUp end={counter.value} duration={2} />
                ) : (
                  0
                )}+
              </h3>
              <p>{counter.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Simple count up function
const CountUp = ({ end, duration }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const incrementTime = Math.floor((duration * 1000) / end);
    
    const timer = setInterval(() => {
      start += 1;
      if (start > end) {
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <>{count}</>;
};

export default CounterSection;
import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { CalendarDays } from "lucide-react";

const events = [
  {
    title: "GitHub Workshop",
    date: "10th Sept 2025",
    info: "Hands-on session on Git & GitHub essentials",
    img: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?w=1200&auto=format&fit=crop&q=80",
  },
  {
    title: "CODEFLIX",
    date: "15th Sept 2025",
    info: "A coding marathon with exciting challenges",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&auto=format&fit=crop&q=80",
  },
  {
    title: "Art Fest",
    date: "20th Sept 2025",
    info: "Celebrating art, music and creativity together",
    img: "https://plus.unsplash.com/premium_photo-1663937576067-14a5dde2f326?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export default function EventCarousel() {
  const cardsRef = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const scrolling = useRef(false);
  const cursorRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    if (activeIndex === prevIndex) return;
    if (cardsRef.current[activeIndex] && cardsRef.current[prevIndex]) {
      const direction = activeIndex > prevIndex ? 1 : -1;

      gsap.to(cardsRef.current[prevIndex], {
        x: direction > 0 ? -200 : 200,
        opacity: 0,
        duration: 0.6,
        ease: "power3.inOut",
      });

      gsap.fromTo(
        cardsRef.current[activeIndex],
        { x: direction > 0 ? 200 : -200, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: "power3.inOut" }
      );
    }
    setPrevIndex(activeIndex);
  }, [activeIndex, prevIndex]);

  const nextCard = useCallback(() => {
    setActiveIndex((i) => (i < events.length - 1 ? i + 1 : i));
  }, []);

  const prevCard = useCallback(() => {
    setActiveIndex((i) => (i > 0 ? i - 1 : i));
  }, []);

  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault();
      if (scrolling.current) return;
      scrolling.current = true;

      if (e.deltaY > 0) {
        nextCard();
      } else if (e.deltaY < 0) {
        prevCard();
      }

      setTimeout(() => {
        scrolling.current = false;
      }, 700);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [nextCard, prevCard]);

  useEffect(() => {
    const cursor = cursorRef.current;

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.3, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.3, ease: "power3.out" });
    const scaleXTo = gsap.quickTo(cursor, "scaleX", { duration: 0.6, ease: "elastic.out(1,0.3)" });
    const scaleYTo = gsap.quickTo(cursor, "scaleY", { duration: 0.6, ease: "elastic.out(1,0.3)" });

    let lastX = 0;
    let lastY = 0;

    const moveCursor = (e) => {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;

      xTo(e.clientX - 40);
      yTo(e.clientY - 40);

      // calculate stretch based on velocity
      const stretchX = gsap.utils.clamp(0.8, 1.4, 1 + dx / 100);
      const stretchY = gsap.utils.clamp(0.8, 1.4, 1 + dy / 100);

      scaleXTo(stretchX);
      scaleYTo(stretchY);

      lastX = e.clientX;
      lastY = e.clientY;
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
      );
    }
  }, []);

  return (
    <div className="h-screen w-screen bg-black flex flex-col items-center justify-center relative overflow-hidden fixed top-0 left-0">
      {/* Custom Cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-20 h-20 rounded-full border-4 border-red-500 flex items-center justify-center pointer-events-none opacity-0 transition-opacity duration-300 z-50 backdrop-blur-md bg-white/10"
      >
        <span className="text-red-500 font-bold">View</span>
      </div>

      {/* Title */}
      <h1
        ref={titleRef}
        className="text-6xl font-extrabold text-red-500 mb-6 tracking-wide uppercase z-20 font-['Playfair_Display'] drop-shadow-[0_0_15px_rgba(255,0,0,0.5)]"
      >
        Events
      </h1>

      <div className="flex items-center justify-center w-full mb-6 z-20">
        <div className="flex w-2/3 items-center justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gray-700" />
          <div
            className="absolute top-1/2 left-0 h-[2px] bg-red-600 transition-all duration-500"
            style={{ width: `${(activeIndex / (events.length - 1)) * 100}%` }}
          />
          {events.map((_, i) => (
            <div
              key={i}
              className={`w-5 h-5 rounded-full z-10 transition-all duration-300 ${
                i <= activeIndex ? "bg-red-600" : "bg-gray-500"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="w-full h-full relative flex-1">
        {events.map((event, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className={`group absolute inset-0 w-full h-full bg-gradient-to-br from-red-600 to-black text-white shadow-2xl overflow-hidden transition-all duration-700 flex-shrink-0 ${
              i === activeIndex ? "opacity-100 scale-100" : "opacity-0 scale-95"
            } cursor-none`}
            onMouseEnter={() => cursorRef.current?.classList.add("opacity-100")}
            onMouseLeave={() => cursorRef.current?.classList.remove("opacity-100")}
          >
            <img
              src={event.img}
              alt={event.title}
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/30 to-black/80" />

            <div className="relative p-24 flex flex-col justify-center h-full">
              <h2 className="text-7xl font-bold tracking-wide z-10 relative drop-shadow-lg">
                {event.title}
              </h2>
              <div className="flex items-center mt-6 space-x-3 text-gray-200 z-10 relative">
                <CalendarDays size={28} />
                <span className="text-2xl">{event.date}</span>
              </div>

              <p className="mt-4 text-xl text-gray-300 z-10 relative max-w-3xl">
                {event.info}
              </p>

              <div className="absolute bottom-0 left-0 w-full h-[6px] bg-gradient-to-r from-transparent via-red-500 to-transparent animate-pulse" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center mt-6 space-x-8 z-20">
        <button
          onClick={prevCard}
          disabled={activeIndex === 0}
          className={`rounded-full text-white text-2xl font-bold shadow-lg transition-all transform hover:scale-110 px-8 py-4 ${
            activeIndex === 0
              ? "bg-gray-700 cursor-not-allowed"
              : "bg-gradient-to-r from-red-700 to-red-500 hover:from-red-600 hover:to-red-400"
          }`}
        >
          ← Prev
        </button>
        <button
          onClick={nextCard}
          disabled={activeIndex === events.length - 1}
          className={`rounded-full text-white text-2xl font-bold shadow-lg transition-all transform hover:scale-110 px-8 py-4 ${
            activeIndex === events.length - 1
              ? "bg-gray-700 cursor-not-allowed"
              : "bg-gradient-to-r from-red-700 to-red-500 hover:from-red-600 hover:to-red-400"
          }`}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

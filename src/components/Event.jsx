"use client"
import { useEffect, useRef, useState, useCallback } from "react"
import { gsap } from "gsap"
import { CalendarDays, ArrowLeft, ArrowRight } from "lucide-react"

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
        img: "https://plus.unsplash.com/premium_photo-1663937576067-14a5dde2f326?q=80&w=1170&auto=format&fit=crop&q=80",
    }, {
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
        img: "https://plus.unsplash.com/premium_photo-1663937576067-14a5dde2f326?q=80&w=1170&auto=format&fit=crop&q=80",
    },
]

export default function EventCarousel() {
    const cardsRef = useRef([])
    const [activeIndex, setActiveIndex] = useState(0)
    const [prevIndex, setPrevIndex] = useState(0)
    const scrolling = useRef(false)
    const cursorRef = useRef(null)
    const titleRef = useRef(null)

    useEffect(() => {
        if (cardsRef.current[activeIndex] && cardsRef.current[prevIndex]) {
            const direction = activeIndex > prevIndex ? 1 : -1

            gsap.to(cardsRef.current[prevIndex], {
                x: direction > 0 ? -200 : 200,
                opacity: 0,
                duration: 0.6,
                ease: "power3.inOut",
            })

            gsap.fromTo(
                cardsRef.current[activeIndex],
                { x: direction > 0 ? 200 : -200, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.6, ease: "power3.inOut" },
            )
        }
        setPrevIndex(activeIndex)
    }, [activeIndex, prevIndex])

    const nextCard = useCallback(() => {
        setActiveIndex((i) => (i < events.length - 1 ? i + 1 : i))
    }, [])

    const prevCard = useCallback(() => {
        setActiveIndex((i) => (i > 0 ? i - 1 : i))
    }, [])

    useEffect(() => {
        const section = document.querySelector("#event-section");
        if (!section) return;

        const handleWheel = (e) => {
            // only handle scroll inside this section
            if (!section.contains(e.target)) return;

            e.preventDefault(); // only prevent default inside this section
            if (scrolling.current) return;
            scrolling.current = true;

            if (e.deltaY > 0) nextCard();
            else if (e.deltaY < 0) prevCard();

            setTimeout(() => (scrolling.current = false), 700);
        };

        section.addEventListener("wheel", handleWheel, { passive: false });
        return () => section.removeEventListener("wheel", handleWheel);
    }, [nextCard, prevCard]);




    useEffect(() => {
        const cursor = cursorRef.current

        const xTo = gsap.quickTo(cursor, "x", { duration: 0.3, ease: "power3.out" })
        const yTo = gsap.quickTo(cursor, "y", { duration: 0.3, ease: "power3.out" })
        const scaleXTo = gsap.quickTo(cursor, "scaleX", { duration: 0.6, ease: "elastic.out(1,0.3)" })
        const scaleYTo = gsap.quickTo(cursor, "scaleY", { duration: 0.6, ease: "elastic.out(1,0.3)" })

        let lastX = 0
        let lastY = 0

        const moveCursor = (e) => {
            const dx = e.clientX - lastX
            const dy = e.clientY - lastY

            xTo(e.clientX - 40)
            yTo(e.clientY - 40)

            const stretchX = gsap.utils.clamp(0.8, 1.4, 1 + dx / 100)
            const stretchY = gsap.utils.clamp(0.8, 1.4, 1 + dy / 100)

            scaleXTo(stretchX)
            scaleYTo(stretchY)

            lastX = e.clientX
            lastY = e.clientY
        }

        window.addEventListener("mousemove", moveCursor)
        return () => window.removeEventListener("mousemove", moveCursor)
    }, [])

    useEffect(() => {
        if (titleRef.current) {
            gsap.fromTo(titleRef.current, { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" })
        }
    }, [])

    return (
        <div className="relative w-screen h-screen bg-white flex flex-col">
            <div
                ref={cursorRef}
            >
            </div>

            <div ref={titleRef} className="absolute top-8 left-8 z-20">
                <div className="title text-4xl audiowide uppercase">Events</div>
                <div className="w-24 h-1 mt-2" style={{ backgroundColor: "#ff6b7d" }}></div>
            </div>

            <div id = "event-section" className="w-full h-full relative flex-1">
                {events.map((event, i) => (
                    <div
                        key={i}
                        ref={(el) => (cardsRef.current[i] = el)}
                        className={`group absolute inset-0 w-full h-full text-white overflow-hidden transition-all duration-700 flex-shrink-0 ${i === activeIndex ? "opacity-100 scale-100" : "opacity-0 scale-95"
                            } cursor-none`}
                        onMouseEnter={() => cursorRef.current.classList.add("opacity-100")}
                        onMouseLeave={() => cursorRef.current.classList.remove("opacity-100")}
                    >
                        <div className="absolute top-32 left-1/2 transform -translate-x-1/2 flex items-center justify-center w-2/3 max-w-md z-20">
                            <div className="flex w-full items-center justify-between relative">
                                <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/80" />
                                {events.map((_, i) => (
                                    <div
                                        key={i}
                                        className={`w-4 h-4 rounded-full z-10 transition-all duration-500 border-2 ${i <= activeIndex
                                            ? "bg-[#ff6b7d] border-black/30 shadow-lg"
                                            : "bg-black/10 border-black/20"
                                            }`}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="absolute inset-0 w-full h-full">
                            <div className="absolute inset-x-0 top-[150px] bottom-[150px] w-full overflow-hidden">
                                <img
                                    src={event.img}
                                    alt={event.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

                            </div>
                        </div>

                        <div className="relative p-8 flex flex-col justify-center h-full max-w-4xl mx-auto">
                            <div className="fixed bottom-0 left-0 pb-50 pl-10">
                                <h2 className="title text-6xl audiowide uppercase text-white mb-8 tracking-wide">{event.title}</h2>

                                <div className="flex items-center mb-6 space-x-4 text-white/90">
                                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "#ff6b7d" }}>
                                        <CalendarDays size={24} />
                                    </div>
                                    <span className="text-2xl font-medium">{event.date}</span>
                                </div>

                                <p className="text-xl text-white/80 leading-relaxed max-w-2xl">{event.info}</p>

                                <div className="w-24 h-1 mt-2" style={{ backgroundColor: "#ff6b7d" }}></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>


        </div >
    )
}
import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"

export const CustomCursor = ({ text = 'View!', visible }) => {

    const cursorRef = useRef(null)
    const textRef = useRef(null)


    // Sigue al ratón sin pasar por el estado de React
    useGSAP(() => {
        gsap.set(cursorRef.current, { xPercent: -50, yPercent: -50 })
        const xTo = gsap.quickTo(cursorRef.current, 'x', { duration: 0.2, ease: 'power3.out' })
        const yTo = gsap.quickTo(cursorRef.current, 'y', { duration: 0.2, ease: 'power3.out' })

        const handleMouseMove = (ev) => {
            xTo(ev.clientX)
            yTo(ev.clientY)
        }
        window.addEventListener('mousemove', handleMouseMove)

        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    useGSAP(() => {
        let tl = gsap.timeline({ defaults: { duration: 0.2, ease: 'bounce.inOut' } });
        let mm = gsap.matchMedia();

        mm.add('(min-width: 500px)', () => {
            if (visible) {
                tl.to(cursorRef.current, {
                    scale: 1, opacity: 1
                })
            } else {
                tl.to(cursorRef.current, { scale: 0, opacity: 0 })
            }
        })

    }, { dependencies: [visible] })


    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 size-[100px] z-100 bg-yellow-50 rounded-full flex justify-center items-center pointer-events-none scale-0"
        >
            <h3
                ref={textRef}
                className="font-bold text-lg text-center text-balance leading-5">
                {text}
            </h3>
        </div>
    )
}

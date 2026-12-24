import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Inverso de la salida del hero: el footer llega desde atrás mientras se destapa
export const useFooterReveal = ({ wrapperRef, contentRef }) => {
    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference) and (min-height: 501px)', () => {
            gsap.from(contentRef.current, {
                scale: 0.9,
                opacity: 0,
                y: -100,
                ease: 'none',
                scrollTrigger: {
                    trigger: wrapperRef.current,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: true,
                }
            })
        })
    })
}

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMenuStore } from "../store/useMenuStore";

gsap.registerPlugin(ScrollTrigger);

export const useSmoothScroll = () => {
    useEffect(() => {
        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const lenis = new Lenis({ anchors: true });
            const update = (time) => lenis.raf(time * 1000);

            // Un único bucle: Lenis avanza en el ticker de GSAP y avisa a ScrollTrigger
            lenis.on('scroll', ScrollTrigger.update);
            gsap.ticker.add(update);
            gsap.ticker.lagSmoothing(0);

            // Suscripción directa (no useEffect): al pulsar un enlace del menú, el scroll
            // debe estar reactivado antes de que Lenis procese ese mismo clic
            const syncWithMenu = ({ isMenuOpen }) => isMenuOpen ? lenis.stop() : lenis.start();
            syncWithMenu(useMenuStore.getState());
            const unsubscribe = useMenuStore.subscribe(syncWithMenu);

            return () => {
                unsubscribe();
                gsap.ticker.remove(update);
                gsap.ticker.lagSmoothing(500, 33);
                lenis.destroy();
            };
        });

        return () => mm.revert();
    }, []);
}

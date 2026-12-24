
import { twMerge } from 'tailwind-merge'
import TextAnimate from '../atoms/textAnimate'
import { useMenuStore } from '../../hooks/store/useMenuStore';
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef } from 'react';
import { CustomEase } from "gsap/CustomEase";


gsap.registerPlugin(useGSAP, CustomEase);
CustomEase.create('hop', '.8, 0, .3, 1');


const socialLinks = [
    {
        url: 'https://www.linkedin.com/in/lucasroquecugiani/',
        label: 'linkedin'
    },
    {
        url: 'https://github.com/nesmanpro',
        label: 'github'
    },
];

const navItems = [
    {
        url: '#home',
        label: 'home'
    },
    {
        url: '#service',
        label: 'service'
    },
    {
        url: '#work',
        label: 'work'
    },
    {
        url: '#about',
        label: 'about'
    },
    {
        url: '#contact',
        label: 'contact'
    },
]


export default function SideMenu({ className }) {
    const containerRef = useRef();
    const menuRef = useRef();
    const underlayRef = useRef();
    const overlayRef = useRef();
    const linksRef = useRef([]);
    const mailsRef = useRef([]);
    const socialsRef = useRef([]);
    const tlRef = useRef();

    const { isMenuOpen, closeMenu } = useMenuStore();

    useGSAP(() => {
        const tl = gsap.timeline({
            defaults: {
                ease: 'hop',
                duration: .4
            },
            paused: true
        })

        const footerMenuElements = [...mailsRef.current, ...socialsRef.current]
        const links = [...linksRef.current]


        gsap.set(containerRef.current, {
            pointerEvents: 'none',
        })
        gsap.set(overlayRef.current, {
            display: 'hidden',
            opacity: 0,
        })
        gsap.set(menuRef.current, {
            xPercent: 101
        })
        gsap.set(underlayRef.current, {
            scaleX: 0
        })
        gsap.set(links, {
            y: 100,
        })
        gsap.set(footerMenuElements, {
            y: 100,
        })

        tl.to(containerRef.current, {
            pointerEvents: 'auto',
        })
            .to(overlayRef.current, {
                display: 'flex',
                opacity: 1
            }, '<')
            .to(menuRef.current, {
                xPercent: 0
            }, '<')
            .to(underlayRef.current, {
                scaleX: 1
            }, '<')
            // Con el menú ya cubriendo todo, el fondo de la web también se oscurece (ver index.css)
            .add(() => {
                document.documentElement.toggleAttribute('data-menu-open', !tl.reversed())
            })
            .to(links, {
                y: 0,
                duration: .3,
                stagger: 0.05
            }, '+=0.05')
            .to(footerMenuElements, {
                y: 0,
                duration: .6,
            }, '<+=.1')

        tlRef.current = tl;

    }, {})

    // Safari (iOS 26) recorta lo que es fixed en el borde de sus barras translúcidas, pero sí
    // pinta debajo el contenido de la página. Este fondo es absolute (parte de la página) y
    // sigue al scroll para que bajo las barras se vea el color del menú y no la web.
    useEffect(() => {
        const MARGIN = 300;

        const placeUnderlay = () => {
            const el = underlayRef.current;
            if (!isMenuOpen && !tlRef.current?.progress()) {
                el.style.height = '0px';
                return;
            }
            const top = Math.max(0, window.scrollY - MARGIN);
            // Sin pasar del final: alargaría la página
            const bottom = Math.min(document.documentElement.scrollHeight, window.scrollY + window.innerHeight + MARGIN);
            el.style.top = `${top}px`;
            el.style.height = `${bottom - top}px`;
        };

        placeUnderlay();
        window.addEventListener('scroll', placeUnderlay, { passive: true });
        window.addEventListener('resize', placeUnderlay);
        return () => {
            window.removeEventListener('scroll', placeUnderlay);
            window.removeEventListener('resize', placeUnderlay);
        };
    }, [isMenuOpen])

    useEffect(() => {
        if (!tlRef.current) return;

        if (isMenuOpen) {
            tlRef.current.play()
        } else {
            tlRef.current.reverse()
        }

    }, [isMenuOpen])



    return (
        <>
            <div ref={underlayRef} aria-hidden='true' className='absolute left-0 z-40 w-full origin-right bg-gray-900 pointer-events-none sm:hidden'></div>
            <div
                ref={containerRef}
                onClick={() => closeMenu()}
                className={twMerge(`fixed z-40 top-0 left-0 h-dvh w-screen cursor-pointer`, className)}>
                <div
                    ref={overlayRef}
                    className='pointer-events-none fixed z-50 hidden w-screen h-dvh justify-end bg-gray-900/40'>
                    <div
                        ref={menuRef}
                        className='pointer-events-auto z-20 flex w-full sm:w-[clamp(25rem,40vw,70rem)] max-w-2xl flex-col justify-end overflow-hidden bg-gray-900 xl:max-w-3xl 3xl:max-w-4xl'>

                        <nav className='group/nav h-full px-space-md text-menu font-bold uppercase leading-tight sm:px-space-xl flex flex-col justify-center mt-15 sm:mt-0 [@media(max-height:500px)]:text-2xl [@media(max-height:500px)]:leading-none [@media(max-height:500px)]:justify-end [@media(max-height:500px)]:pb-3'>
                            <ul className='flex flex-col gap-y-0 sm:gap-y-space-3xs [@media(max-height:500px)]:gap-y-0'>

                                {navItems.map((item, i) => (
                                    <li
                                        key={item.label}
                                        onClick={() => closeMenu()}
                                        className='group relative flex w-fit items-center text-yellow-100 cursor-pointer overflow-hidden group-hover/nav:overflow-visible'>
                                        <span className='invisible absolute inline-block h-3 w-0 bg-yellow-100 opacity-0 transition-all duration-700 ease-in-out group-hover:visible group-hover:w-7 group-hover:opacity-100'></span>

                                        <span className='transition-transform duration-700 ease-in-out group-hover:translate-x-10'>

                                            <a
                                                ref={link => (linksRef.current[i] = link)}
                                                className='inline-block ' href={item.url}>
                                                {item.label}
                                            </a>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                        <div className='flex flex-col items-start justify-start gap-y-space-sm px-space-md mb-space-sm sm:px-space-xl sm:pb-space-xl [@media(max-height:500px)]:pb-0 text-yellow-100'>
                            <div className='flex flex-col overflow-hidden'>
                                <span
                                    ref={el => (mailsRef.current[0] = el)}
                                    className='text-left text-base-small font-bold uppercase 2xl:text-base'>Email Address</span>
                                <a ref={el => (mailsRef.current[1] = el)}
                                    href="mailto:hola@nesmanpro.com">
                                    <TextAnimate>
                                        <span className='font-mono font-medium text-yellow-50'>
                                            hola@nesmanpro.com
                                        </span>
                                    </TextAnimate>
                                </a>
                            </div>
                            <ul className='flex flex-nowrap justify-start gap-x-space-2xs '>
                                {socialLinks.map((link, i) => (

                                    <li
                                        className='overflow-hidden'
                                        key={link.label}
                                        onClick={() => closeMenu()}>
                                        <a
                                            ref={link => (socialsRef.current[i] = link)}
                                            className='flex h-fit w-fit items-center justify-center rounded-full border-1 border-yellow-100 py-.5 px-2 sm:py-1.5 sm:px-4 '
                                            target='_blank'
                                            href={link.url}
                                        >
                                            <TextAnimate>
                                                <span className='font-mono font-medium text-yellow-50 text-sm sm:text-base uppercase'>{link.label}
                                                </span>
                                            </TextAnimate>
                                        </a>
                                    </li>
                                ))}

                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

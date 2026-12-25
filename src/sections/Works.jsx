import { useGSAP } from "@gsap/react"
import { useRef, useState } from "react"
import ScrollTrigger from "gsap/ScrollTrigger"
import gsap from "gsap"
import SectionLayout from "../components/molecules/SectionLayout"
import { CustomCursor } from "../components/molecules/CustomCursor"

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Raíz pública: "/" en Vercel, "/dev/" en el VPS (VITE_BASE)
const BASE = import.meta.env.BASE_URL

const worksItems = [
    {
        id: '17',
        title: 'Curve Cycling Europe',
        subtitle: 'NextJS, Three.js, GSAP, Lenis',
        categories: ['UI-UX', 'Development'],
        year: '2026',
        imgUrl: `${BASE}img/curve.webp`,
        bgImg: `${BASE}assets/14.jpg`,
        url: 'https://curve-europe.vercel.app/',
        textCursor: 'View Live!'
    },
    {
        id: '16',
        title: 'Aurelia',
        subtitle: 'React, Three.js, GSAP, Lenis',
        categories: ['UI-UX', 'Development'],
        year: '2026',
        imgUrl: `${BASE}img/aurelia.webp`,
        bgImg: `${BASE}assets/14.jpg`,
        url: 'https://jewery-tricopteros.vercel.app/',
        textCursor: 'View Live!'
    },
    {
        id: '12',
        title: "Javi Villalta Soler",
        subtitle: 'NextJS, Typescript, Tailwind, GSAP',
        categories: ['UI-UX', 'Development'],
        year: '2026',
        imgUrl: `${BASE}img/javi.webp`,
        bgImg: `${BASE}assets/14.jpg`,
        url: 'https://portfolio-javi-villasoler.vercel.app/',
        textCursor: 'View Live!'
    },
    {
        id: '11',
        title: "BOCA. Smash Burgers",
        subtitle: 'NextJS, Typescript, Tailwind, GSAP',
        categories: ['UI-UX', 'Development'],
        year: '2026',
        imgUrl: `${BASE}img/boca.webp`,
        bgImg: `${BASE}assets/14.jpg`,
        url: 'https://boca-burguer.vercel.app/',
        textCursor: 'View Live!'
    },
    {
        id: '15',
        title: 'Cosentino x FreePower',
        subtitle: 'WordPress, GSAP, Woosmap, Experian, SAP, Salesforce, J.P. Morgan',
        categories: ['Ecommerce', 'Integrations'],
        year: '2026',
        imgUrl: `${BASE}img/freepower.webp`,
        imgRatio: '640 / 436',
        bgImg: `${BASE}assets/14.jpg`,
        url: 'https://www.cosentino.com/landings-usa/freepower/',
        textCursor: 'View Live!'
    },
    {
        id: '14',
        title: 'Cosentino',
        subtitle: 'WordPress, Javascript, GSAP, REST APIs, Microservices, Salesforce',
        categories: ['Frontend', 'Integrations'],
        year: '2026',
        imgUrl: `${BASE}img/cosentino.webp`,
        imgRatio: '640 / 436', // más ancha que el 4/3 por defecto: evita cortar el logo
        bgImg: `${BASE}assets/15.jpg`,
        url: 'https://www.cosentino.com/es/',
        textCursor: 'View Live!'
    },
    {
        id: '13',
        title: "Letsornot Portfolio",
        subtitle: 'NextJS, Typescript, GSAP, Lenis',
        categories: ['UI-UX', 'Development'],
        year: '2026',
        imgUrl: `${BASE}img/letsornot.webp`,
        bgImg: `${BASE}assets/15.jpg`,
        url: 'https://audiovisual-design-portfolio.vercel.app/',
        textCursor: 'View Live!'
    },
    {
        id: '7',
        title: 'Web Intro Animated ',
        subtitle: 'NextJS, GSAP, Tailwind',
        categories: ['UI-UX', 'Development'],
        year: '2025',
        imgUrl: `${BASE}img/img-1.webp`,
        bgImg: `${BASE}assets/14.jpg`,
        url: 'https://github.com/nesmanpro/gsap-react_intro_animation',
        textCursor: 'View GitHub!'
    },
    {
        id: '2',
        title: "BAMBAM Talks",
        subtitle: 'Vanilla JS, GSAP, SASS',
        categories: ['UI-UX', 'Developing'],
        year: '2024',
        imgUrl: `${BASE}img/img-4.webp`,
        bgImg: `${BASE}assets/14.jpg`,
        url: 'https://js-vanilla-scroll-transitions.vercel.app/',
        textCursor: 'View Live!'
    },
    {
        id: '8',
        title: 'NoName Club Intro',
        subtitle: 'React, GSAP, NextJS',
        categories: ['UI-UX', 'Development'],
        year: '2024',
        imgUrl: `${BASE}img/img-7.webp`,
        bgImg: `${BASE}assets/14.jpg`,
        url: 'https://js-vanilla-gsap-animations.vercel.app/',
        textCursor: 'View Live!'
    },
    {
        id: '4',
        title: "Nae Riviera Maya",
        subtitle: 'React, Vite, Tailwind',
        categories: ['UI-UX', 'Developing'],
        year: '2023',
        imgUrl: `${BASE}img/img-6.webp`,
        bgImg: `${BASE}assets/14.jpg`,
        url: 'https://www.naerivieramaya.com/',
        textCursor: 'View Live!'
    },
]

// Decenas del contador: 0 para 1-9, 1 para 10-19...
const TENS = Array.from({ length: Math.floor(worksItems.length / 10) + 1 }, (_, i) => i)

export default function Works() {
    const contRef = useRef(null)
    const tensRef = useRef(null)
    const numbersRef = useRef(null)

    const [cursorVisible, setCursorVisible] = useState(false);
    const [cursorText, setCursorText] = useState('');

    const handleMouseEnter = (text) => {
        setCursorVisible(true)
        setCursorText(text)
    }
    const handleMouseLeave = () => {
        setCursorVisible(false)
        setCursorText('')
    }


    useGSAP(() => {
        const containers = gsap.utils.toArray('[data-container-index]')
        const total = worksItems.length;

        containers.forEach((container, index) => {
            const showNumber = () => {
                gsap.to(numbersRef.current, {
                    yPercent: -(100 / total) * index,
                    ease: "power2.out",
                    duration: 0.5,
                })
                gsap.to(tensRef.current, {
                    yPercent: -(100 / TENS.length) * Math.floor((index + 1) / 10),
                    ease: "power2.out",
                    duration: 0.5,
                })
            }

            ScrollTrigger.create({
                trigger: container,
                start: "top center",
                end: "bottom center",
                onEnter: showNumber,
                onEnterBack: showNumber,
            })
        })

    }, { scope: contRef })



    return (

        <SectionLayout
            id='work'
            title='Selected Works /'
            extra={`(${worksItems.length})`}
            subtitle='(projects)'
            description="Featured projects that have been meticulously crafted with passion to drive results and impact."
        >

            <div ref={contRef} className="grid grid-cols-12 pt-space-lg gap-space-md h-full">
                <div className="sticky top-12 col-span-5 hidden h-fit w-full overflow-hidden text-[22vw] font-normal leading-[0.8] md:flex">
                    <span className="relative">
                        {/* El 0 invisible reserva el ancho y el alto de la cifra */}
                        <span className="invisible">0</span>
                        <div ref={tensRef} className="absolute left-0 top-0 flex w-full flex-col text-right">
                            {TENS.map(ten => <span key={ten}>{ten}</span>)}
                        </div>
                    </span>
                    <span className="relative">
                        <div ref={numbersRef} className="absolute left-0 flex flex-col">
                            {worksItems.map((work, idx) => (
                                <span key={work.id} data-number-index={idx} className={`left-0`}>{(idx + 1) % 10}.</span>
                            ))}
                        </div>
                    </span>
                </div>
                <aside className="col-span-12 flex flex-col gap-y-space-xl  md:col-span-7 md:gap-y-space-2xl">

                    {worksItems.map((work, index) => (
                        <div
                            key={work.id}
                            data-container-index={index}
                            className="@container"
                        >
                            <a
                                href={work.url}
                                target="_blank"
                                onMouseEnter={() => handleMouseEnter(work.textCursor)}
                                onMouseLeave={handleMouseLeave}
                                className="flex aspect-square items-center justify-center overflow-clip rounded-md p-space-md md:p-space-lg xl:p-space-2xl cursor-none relative">
                                <img loading="lazy" className="absolute w-full h-full object-cover object-top" src={work.bgImg} alt="" />
                                <div className="w-full overflow-clip z-0 aspect-[4/3] rounded-md" style={{ aspectRatio: work.imgRatio }}>
                                    <img loading="lazy" className="w-full h-full object-cover object-top" src={work.imgUrl} alt={`${work.title} website preview`} />
                                </div>

                            </a>
                            <div className="flex flex-col justify-between gap-y-space-sm pt-space-xs @lg:flex-row">
                                <div className="flex flex-col gap-y-space-3xs">
                                    <span className="font-mono text-sm text-gray-950/50">{work.subtitle}</span>
                                    <h3 className="w-fit text-heading-3 font-semibold text-gray-800 leading-tight">{work.title}</h3>
                                </div>
                                <div className="flex items-end gap-space-3xs tracking-tight pb-2">
                                    {work.categories.map(cat => (

                                        <span key={cat} className="py-1 px-3 border-1 border-gray-800 text-gray-800 rounded-3xl text-mono uppercase">{cat}</span>
                                    ))}

                                    <span className="py-1 px-3 border-1 border-gray-800 bg-gray-800 text-yellow-300 rounded-3xl text-mono uppercase">{work.year}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </aside>
            </div>

            <CustomCursor text={cursorText} visible={cursorVisible} />
        </SectionLayout>

    )
}

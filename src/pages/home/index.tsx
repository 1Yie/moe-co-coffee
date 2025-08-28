import React, {useRef} from "react"
import gsap from "gsap"
import {useGSAP} from "@gsap/react"
import {SplitText} from "gsap/SplitText"
import {
    aboutImg,
    aboutTexts,
    aboutTitle,
    bottomTexts,
    footer,
    homeTexts,
    maskImgs,
    maskItems,
    maskTexts,
    menuItems,
    titleImg
} from "../../../constants"
import {ScrollTrigger} from "gsap/ScrollTrigger";

export const Home: React.FC = () => {
    const horizontalSectionRef = useRef<HTMLDivElement>(null)
    const horizontalContentRef = useRef<HTMLDivElement>(null)
    const progressRef = useRef<HTMLDivElement>(null)
    const progressContainerRef = useRef<HTMLDivElement>(null)
    const progressOldRef = useRef<HTMLDivElement>(null)
    const heroTitleRef = useRef<HTMLDivElement>(null)

    const descRef = useRef<HTMLParagraphElement>(null);
    const aboutRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const infoRefs = useRef<HTMLDivElement[]>([]);
    const imgRefs = useRef<HTMLImageElement[]>([]);

    const imageUrls = maskImgs;

    useGSAP(() => {
        // SplitText 分割 intro 文字
        const heroSplit = new SplitText(heroTitleRef.current, {type: "chars"})
        const split = new SplitText("#home-desc h1", {type: "words,chars"});
        const subSplit = new SplitText(".subtitle", {type: "chars"})

        heroSplit.chars.forEach((char, i) => {
            gsap.to(char, {
                y: 10,
                duration: 1.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: i * 0.15,
            })
        })

        heroSplit.chars.forEach((char) => char.classList.add('text-gradient'));

        subSplit.chars.forEach((char) => {
            gsap.from(char, {
                opacity: 0,
                yPercent: 100,
                duration: 1.8,
                ease: "expo.out",
                stagger: 0.06,
                delay: 0.1,
            })
        })

        gsap.set(split.chars, {opacity: 0, y: 20})

        gsap.to("#scroll-arrow", {
            y: 10,
            duration: 0.8,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
        });

        ScrollTrigger.create({
            trigger: "#home-intro",
            start: "top top",
            end: "bottom top",
            onUpdate: (self) => {
                if (self.progress > 0.3) {
                    gsap.to("#scroll-arrow", {opacity: 0, duration: 0.5});
                } else {
                    gsap.to("#scroll-arrow", {opacity: 1, duration: 0.5});
                }
            },
        });
        // 漂浮方块初始位置 + 波浪动画
        const boxes = gsap.utils.toArray(".floating-box") as HTMLElement[]
        const positions = [
            {x: -380, y: 80, rotation: 10},
            {x: 0, y: 98, rotation: 0},
            {x: 310, y: 86, rotation: -13},
        ]

        boxes.forEach((box, i) => {
            const pos = positions[i] || {x: 0, y: 0, rotation: 0}
            gsap.set(box, {
                x: pos.x,
                y: pos.y,
                rotation: pos.rotation,
                scale: 1,
                opacity: 1,
                height: gsap.utils.random(180, 220),
                width: gsap.utils.random(200, 240),
            })

            // 波浪浮动
            gsap.to(box, {
                y: () => pos.y + gsap.utils.random(-30, 30),
                rotation: () => pos.rotation + gsap.utils.random(-5, 5),
                duration: gsap.utils.random(2, 4),
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: i * 0.2,
            })
            gsap.to(box, {
                x: pos.x + gsap.utils.random(30, 50),
                duration: gsap.utils.random(12, 20),
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            })
        })

        // 遮罩初始状态
        gsap.set(".mask-left", {x: "-100%", opacity: 0})
        gsap.set(".mask-right", {x: "100%", opacity: 0})

        const intro = document.querySelector("#home-intro") as HTMLDivElement;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "#home-intro",
                start: "top top",
                end: () => `+=${intro.offsetHeight * 8}`,
                scrub: true,
                pin: true,
            },
        })

        tl.fromTo(
            "#bottom-left-text",
            {opacity: 1, y: 0},
            {opacity: 0, y: -80, duration: 1.5, ease: "expo.out"}
        );

        tl.fromTo(
            "#bottom-right-text",
            {opacity: 1, y: 0},
            {opacity: 0, y: -80, duration: 1.5, ease: "expo.out"},
            "<" // 与左文字同步
        );

        // 左右底部文字淡出
        tl.to(["#bottom-left-text", "#bottom-right-text"], {
            opacity: 0,
            y: -80,
            duration: 1.5,
            ease: "expo.inOut",
        })

        // 漂浮方块淡出
        tl.to(".floating-box", {
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power1.out"
        })

        // Hero title 淡出
        tl.to(heroTitleRef.current, {opacity: 0, y: -40, duration: 0.6, ease: "power2.out"}, "<")

        // Intro 文字逐字出现
        tl.to(split.chars, {opacity: 1, y: 0, stagger: 0.05, duration: 1, ease: "expo.out"}, "<")

        // 阶段2：遮罩合拢
        tl.set(".mask-left", {opacity: 1})
        tl.set(".mask-right", {opacity: 1}, "<")
        tl.to(".mask-left", {x: "0%", duration: 1.2, ease: "power3.inOut"}, ">0.2")
        tl.to(".mask-right", {x: "0%", duration: 1.2, ease: "power3.inOut"}, "<")
        tl.to(split.chars, {opacity: 0}, "<0.5")
        tl.set([".mask-left", ".mask-right"], {zIndex: 10});

        tl.to(["#header-left", "#header-right"], {
            color: "white",
            backgroundColor: "#00000050",
            backdropFilter: "blur(20px)",
            duration: 0.6,
            ease: "power1.inOut",
        });

        // 阶段3：遮罩内图片 + 文字 + 进度
        const items = maskItems;

        let lastProgress = 0; // 累计百分比
        const step = 100 / items.length;

        items.forEach((item, i) => {
            if (i === 0) {
                tl.set(progressContainerRef.current, {opacity: 1});
            }

            // 图片 + 文字淡入
            tl.fromTo(item.img, {opacity: 0, x: -100}, {opacity: 1, x: 0, duration: 1});
            tl.fromTo(item.text, {opacity: 0, x: 100}, {opacity: 1, x: 0, duration: 1}, "<");

            // 当前条填充 + 渐变光泽
            tl.fromTo(
                progressRef.current,
                {
                    width: `${lastProgress}%`,
                    duration: 2,
                    ease: "linear",
                    background: "linear-gradient(to right, rgba(255,255,255,0.6), rgba(255,255,255,1))"
                },
                {
                    width: `${lastProgress + step}%`,
                    duration: 2,
                    ease: "linear",
                    background: "linear-gradient(to right, rgba(255,255,255,0.6), rgba(255,255,255,1))"
                },
                "<"
            );

            // 保存本轮结束位置
            lastProgress += step;

            // 如果不是最后一张 -> 图片/文字淡出
            if (i < items.length - 1) {
                tl.to([item.img, item.text], {opacity: 0, duration: 0.8, y: -20}, ">");
            }
        });


        // 阶段4：横向滚动
        if (horizontalSectionRef.current && horizontalContentRef.current) {
            const section = horizontalSectionRef.current
            const content = horizontalContentRef.current

            const contentWidth = content.scrollWidth;
            const viewportWidth = section.getBoundingClientRect().width;

            gsap.to(content, {
                x: () => -(contentWidth - viewportWidth),
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: () => `+=${contentWidth - viewportWidth}`,
                    pin: true,
                    scrub: 1,
                    invalidateOnRefresh: true,
                },
            })
        }

        // about
        // 标题淡入
        gsap.from(titleRef.current, {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: aboutRef.current,
                start: "top 80%",
            },
        });

        // desc
        gsap.from(descRef.current, {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: aboutRef.current,
                start: "top 80%",
            },
        });

        // 信息卡淡入
        infoRefs.current.forEach((el, i) => {
            gsap.from(el, {
                opacity: 0,
                y: 50,
                duration: 1,
                delay: i * 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: aboutRef.current,
                    start: "top 80%",
                },
            });
        });

        // 图片淡入
        imgRefs.current.forEach((img, i) => {
            gsap.fromTo(
                img,
                {opacity: 0, y: 30},
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    delay: i * 0.2,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: aboutRef.current,
                        start: "top 80%",
                    },
                }
            );
        });

    })

    return (
        <>
            <div
                id="home-intro"
                className="h-[100vh] flex items-center justify-center relative overflow-hidden bg-white"
            >
                {/* Hero Title */}
                <div ref={heroTitleRef} className="absolute top-1/5 w-full text-center z-5 pointer-events-none">
                    {homeTexts.map((item) => (
                        <h1
                            className="text-5xl md:text-7xl font-extrabold text-black"
                        >
                            {item.title.split("\n").map((line, idx) => (
                                <React.Fragment key={idx}>
                                    {line}
                                    <br/>
                                </React.Fragment>
                            ))}
                        </h1>
                    ))}
                </div>


                {/* 底部文字 */}
                {bottomTexts.map((item) => (
                    <div
                        key={item.id}
                        id={`bottom-${item.id}-text`}
                        className={`absolute bottom-6 ${item.id === "left" ? "left-6 text-left" : "right-6 text-right"} text-lg text-gray-700 opacity-0 subtitle`}
                    >
                        {item.content.split("\n").map((line, idx) => (
                            <React.Fragment key={idx}>
                                {line}
                                <br/>
                            </React.Fragment>
                        ))}
                    </div>
                ))}

                {/* 漂浮方块 */}
                {titleImg.map((src, idx) => (
                    <div key={idx} className="floating-box absolute z-10">
                        <img
                            src={src}
                            className="rounded-lg shadow-2xl object-cover"
                            alt="block"
                        />
                    </div>
                ))}


                {/* 遮罩层 */}
                <div id="overlay" className="absolute inset-0">

                    {/* 1. 遮罩背景：始终左右各 1/2，用于合拢动画 */}
                    <div className="mask-left absolute inset-y-0 left-0 right-1/2 bg-black z-[30]"/>
                    <div className="mask-right absolute inset-y-0 right-0 left-1/2 bg-black z-[30]"/>

                    {/* 2. 内容层：移动端上下、桌面端左右 */}
                    <div className="relative z-[20] flex flex-col md:flex-row w-full h-full">

                        {/* 图片区域：移动端占上半，桌面占左半 */}
                        <div
                            className="mask-left relative w-full md:w-1/2 h-1/2 md:h-full z-20 flex items-center justify-center">
                            <div className="relative w-full h-full flex items-center justify-center">
                                {imageUrls.map((url, idx) => (
                                    <img
                                        key={`img${idx + 1}`}
                                        id={`img${idx + 1}`}
                                        src={url}
                                        alt={url}
                                        className="w-[70%] rounded-xl shadow-lg absolute opacity-0"
                                    />
                                ))}
                            </div>
                        </div>


                        {/* 文字 + 进度：移动端占下半，桌面占右半 */}
                        <div
                            className="relative w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center overflow-hidden">
                            <div className="relative w-full h-full flex flex-col items-center justify-center px-8">
                                {maskTexts.map((text, idx) => (
                                    <div
                                        key={`text${idx + 1}`}
                                        id={`text${idx + 1}`}
                                        className="text-base sm:text-xl md:text-2xl font-medium text-white text-center md:text-left opacity-0 break-words absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                                    >
                                        {text.split("\n").map((line, lineIdx) => (
                                            <React.Fragment key={lineIdx}>
                                                {line}
                                                <br/>
                                            </React.Fragment>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* 进度条 */}
                        <div
                            className="absolute bottom-6 right-6 w-32 h-2 bg-gray-500/50 rounded-full overflow-hidden opacity-0 z-40"
                            ref={progressContainerRef}
                        >
                            <div ref={progressOldRef}
                                 className="absolute top-0 left-0 h-full w-0 bg-white/50 z-10"/>
                            <div ref={progressRef}
                                 className="absolute top-0 left-0 h-full w-0 bg-white z-20"/>
                        </div>
                    </div>
                </div>


                {/* Intro 文字 */}
                <div id="home-desc"
                     className="flex items-center justify-center relative z-30 mx-12 whitespace-pre-line">
                    {homeTexts.map((item, i) => (
                        <h1
                            key={i}
                            className="text-4xl md:text-6xl font-bold select-none text-left text-black leading-snug"
                        >
                            {item.description.split("\n").map((line, idx) => (
                                <React.Fragment key={idx}>
                                    {line}
                                    <br/>
                                </React.Fragment>
                            ))}
                        </h1>
                    ))}
                </div>

                {/* 向下箭头 */}
                <div id="scroll-arrow" className="absolute left-1/2 top-[90%] z-40 -translate-x-1/2 -translate-y-1/2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-black" fill="none"
                         viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
                    </svg>
                </div>
            </div>

            {/* 横向滚动/菜单 */}
            <section
                id="menu"
                ref={horizontalSectionRef}
                className="horizontal-section h-screen overflow-hidden"
            >
                <div ref={horizontalContentRef} className="horizontal-content flex w-full h-full">
                    {menuItems.map((category, idx) => (
                        <div
                            key={idx}
                            className="panel flex-shrink-0 w-full h-full flex items-center justify-center bg-stone-50 relative"
                            style={{minWidth: '100vw'}}
                        >
                            <div className="max-w-4xl w-full h-full flex flex-col justify-center px-16 py-12">
                                {/* 分类标题 */}
                                <div className="text-center mb-10">
                                    <h2 className="text-4xl font-bold text-stone-800 mb-4">
                                        {category.category}
                                    </h2>
                                    <div className="w-16 h-0.5 bg-stone-400 mx-auto"></div>
                                </div>

                                {/* 菜单项网格 */}
                                <div className={`grid gap-y-3 ${category.items.length <= 8 ? 'grid-cols-1'
                                    : category.items.length <= 16
                                        ? 'grid-cols-1 lg:grid-cols-2 lg:gap-x-12'
                                        : 'grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 lg:gap-x-10 xl:gap-x-8'
                                }`}>
                                    {category.items.map((item, itemIdx) => (
                                        <div
                                            key={itemIdx}
                                            className="flex justify-between items-center text-base sm:text-xl py-1.5 sm:py-2  hover:bg-white/60 transition-colors duration-200 rounded px-2"
                                        >
                                            <span className="flex-shrink-0 pr-3 text-stone-800">
                                                {item.name}
                                            </span>
                                            <span
                                                className="flex-1 border-b border-dotted border-stone-300 mx-3 min-w-8"></span>
                                            <span className="flex-shrink-0 pl-3 font-semibold text-stone-700">
                                                {item.price}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 简洁页码 */}
                            <div className="absolute bottom-6 right-6">
                                <div
                                    className="bg-white/80 px-3 py-1 rounded text-stone-600 text-sm border border-stone-200">
                                    {idx + 1}/{menuItems.length}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <div
                id="about"
                ref={aboutRef}
                className="min-h-screen bg-white flex flex-col justify-start items-center"
            >
                <div className="flex flex-col max-w-5xl w-full p-12 md:p-32 space-y-8">
                    <h1 ref={titleRef} className="text-4xl md:text-5xl font-bold text-black text-center md:text-left">
                        {aboutTitle.title}
                    </h1>

                    <p
                        ref={descRef}
                        className="text-lg md:text-xl text-gray-700 leading-relaxed text-center md:text-left"
                    >
                        {aboutTitle.description.split("\n").map((line, idx) => (
                            <React.Fragment key={idx}>
                                {line}
                                <br/>
                            </React.Fragment>
                        ))}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                        {aboutTexts.map((info, idx) => (
                            <div
                                key={idx}
                                ref={(el) => {
                                    if (el) infoRefs.current[idx] = el;
                                }}
                            >
                                <h2 className="text-2xl font-semibold text-black mb-2">{info.title}</h2>
                                <p className="text-gray-600">{info.value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-4 mt-8 justify-center md:justify-start">
                        {aboutImg.map((src, idx) => (
                            <img
                                key={idx}
                                ref={(el) => {
                                    if (el) imgRefs.current[idx] = el;
                                }}
                                src={src}
                                alt={`咖啡馆图片 ${idx + 1}`}
                                className="w-60 h-40 object-cover rounded-lg shadow-lg"
                            />
                        ))}
                    </div>
                </div>
            </div>


            {/* Footer */}
            <div className="bg-white border-t border-gray-200 mt-16">
                <div className="max-w-7xl mx-auto px-8 py-4 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-gray-500">
                        {footer.copyright}
                    </p>

                    <p className="text-sm text-gray-500 text-center mt-2 md:mt-0">
                        {footer.content}
                    </p>

                    <div className="flex space-x-4 mt-2 md:mt-0">
                        <a href="#" className="text-gray-500 hover:text-gray-700 transition-colors">微博</a>
                        <a href="#" className="text-gray-500 hover:text-gray-700 transition-colors">微信</a>
                        <a href="#" className="text-gray-500 hover:text-gray-700 transition-colors">Instagram</a>
                    </div>
                </div>
            </div>

        </>
    )
}

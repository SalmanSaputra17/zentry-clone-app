import {useGSAP} from "@gsap/react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/all";
import AnimatedTitle from "./AnimatedTitle.jsx";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    useGSAP(() => {
        const clipAnimation = gsap.timeline({
            scrollTrigger: {
                trigger: '#clip',
                start: 'center center',
                end: '+=800 center',
                scrub: 0.8,
                pin: true,
                pinSpacing: true,
            }
        });

        clipAnimation.to('.mask-clip-path', {
            width: '100vw',
            height: '100vh',
            borderRadius: 0,
        });
    });

    return (
        <div id="about" className="w-screen min-h-screen">
            <div className="relative flex flex-col items-center gap-5 mt-36 mb-8">
                <h2 className="font-general text-sm sm:text-[10px] uppercase">Welcome to Zentry</h2>
                <AnimatedTitle
                    title={"Disc<b>o</b>ver the world&lsquo;s<br/>l<b>a</b>rgest shared <b>a</b>dventure"}
                    containerClass={"mt-5 text-center !text-black"}/>
                <div className="about-subtext">
                    <b>The game of games begin-your life, now an epic MMORPG.</b>
                    <p>Zentry unites every player from countless games and platforms.</p>
                </div>
            </div>
            <div id="clip" className="w-screen h-dvh">
                <div className="mask-clip-path about-image">
                    <img src="/img/about.webp" alt="About background image"
                         className="absolute top-0 left-0 size-full object-cover"/>
                </div>
            </div>
        </div>
    )
}
export default About

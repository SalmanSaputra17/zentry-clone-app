import {useEffect, useRef, useState} from "react";
import Button from "./Button.jsx";
import {TiLocationArrow} from "react-icons/ti";
import {useGSAP} from "@gsap/react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const [currentIndex, setCurrentIndex] = useState(1);
    const [hasClicked, setHasClicked] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [loadedVideos, setLoadedVideos] = useState(0);

    const totalVideos = 4;
    const upcomingVideoIndex = (currentIndex % totalVideos) + 1;
    const nextVideoRef = useRef(null);

    const getVideoSrc = (index) => `videos/hero-${index}.mp4`;
    const handleMiniVideoClick = () => {
        setHasClicked(true);
        setCurrentIndex(upcomingVideoIndex);
    }
    const handleVideoLoad = () => {
        setLoadedVideos((prevLoadedVideos) => prevLoadedVideos + 1);
    }

    useEffect(() => {
        if (loadedVideos === totalVideos - 1) {
            setIsLoading(false);
        }
    }, [loadedVideos]);

    useGSAP(() => {
        if (hasClicked) {
            gsap.set('#next-video', {visibility: 'visible'});

            gsap.from('#curren-video', {
                transformOrigin: 'center center',
                scale: 0,
                duration: 1.5,
                ease: 'power1.inOut',
            });

            gsap.to('#next-video', {
                transformOrigin: 'center center',
                scale: 1,
                width: '100%',
                height: '100%',
                duration: 1,
                ease: 'power1.inOut',
                onStart: () => nextVideoRef.current.play()
            });
        }
    }, {dependencies: [currentIndex], revertOnUpdate: true});

    useGSAP(() => {
        gsap.set('#hero-video-frame', {
            clipPath: 'polygon(10% 0%, 78% 0%, 90% 88%, 0% 95%)',
        });

        gsap.from('#hero-video-frame', {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            ease: 'power1.inOut',
            scrollTrigger: {
                trigger: '#hero-video-frame',
                start: 'center center',
                end: 'bottom center',
                scrub: true,
            }
        });
    });

    return (
        <div className="relative h-dvh w-screen overflow-x-hidden">
            {isLoading && (
                <div className="absolute flex-center h-dvh w-screen z-[100] overflow-hidden bg-violet-50">
                    <div className="three-body">
                        <div className="three-body__dot"></div>
                        <div className="three-body__dot"></div>
                        <div className="three-body__dot"></div>
                    </div>
                </div>
            )}
            <div id="hero-video-frame" className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75">
                <div>
                    <div
                        className="mask-clip-path absolute-center absolute z-50 size-58 cursor-pointer rounded-xl overflow-hidden">
                        <div onClick={handleMiniVideoClick}
                             className="origin-center scale-50 opacity-0 transition-all ease-in duration-300 hover:scale-100 hover:opacity-100">
                            <video
                                id="current-video"
                                ref={nextVideoRef}
                                src={getVideoSrc(upcomingVideoIndex)}
                                onLoadedData={handleVideoLoad}
                                loop
                                muted
                                className="size-64 origin-center scale-150 object-cover object-center"
                            />
                        </div>
                    </div>
                    <video
                        id="next-video"
                        ref={nextVideoRef}
                        src={getVideoSrc(currentIndex)}
                        onLoadedData={handleVideoLoad}
                        loop
                        muted
                        className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
                    />
                    <video
                        src={getVideoSrc(currentIndex === totalVideos - 1 ? 1 : currentIndex)}
                        onLoadedData={handleVideoLoad}
                        autoPlay
                        loop
                        muted
                        className="absolute top-0 left-0 size-full object-cover object-center"
                    />
                </div>
                <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75">
                    G<b>a</b>ming
                </h1>
                <div className="absolute top-0 left-0 z-40 size-full">
                    <div className="mt-24 px-5 sm:px-10">
                        <h1 className="special-font hero-heading text-blue-100">Redefi<b>n</b>e</h1>
                        <p className="mb-5 max-w-64 font-robert-regular text-blue-75">
                            Enter the Meta Game Layer<br/>
                            Unleash the Play Economy
                        </p>
                        <Button id="watch-trailer" title="Watch Trailer" leftIcon={<TiLocationArrow/>}
                                containerClass="!bg-yellow-300 flex-center gap-1"/>
                    </div>
                </div>
            </div>
            <h1 className="special-font hero-heading absolute bottom-5 right-5 text-black">
                G<b>a</b>ming
            </h1>
        </div>
    )
}
export default Hero

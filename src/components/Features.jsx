import {TiLocationArrow} from "react-icons/ti";
import {useRef, useState} from "react";

const BentoCard = ({src, title, description}) => {
    return (
        <div className="relative size-full">
            <video
                src={src}
                loop
                muted
                autoPlay
                className="absolute top-0 left-0 size-full object-cover object-center"
            />
            <div className="relative z-10 flex flex-col justify-between size-full p-5 text-blue-50">
                <div>
                    <h1 className="bento-title special-font">{title}</h1>
                    {description && (
                        <p className="mt-3 max-w-64 text-xs md:text-base">{description}</p>
                    )}
                </div>
            </div>
        </div>
    )
}

const BentoTilt = ({children, className = ''}) => {
    const [transformStyle, setTransformStyle] = useState('');
    const itemRef = useRef();

    const handleMouseMove = (e) => {
        if (!itemRef.current) return;

        const {left, top, width, height} = itemRef.current.getBoundingClientRect();

        const relativeX = (e.clientX - left) / width;
        const relativeY = (e.clientY - top) / height;

        const tiltX = (relativeY - 0.5) * 5;
        const tiltY = (relativeX - 0.5) * -5;

        const newTransformStyle = `perspective(850px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.98, 0.98, 0.98)`;

        setTransformStyle(newTransformStyle);
    }
    const handleMouseLeave = () => {
        setTransformStyle('');
    }

    return (
        <div ref={itemRef} className={className} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
             style={{transform: transformStyle}}>
            {children}
        </div>
    )
}
const Features = () => {
    return (
        <section className="bg-black pb-52">
            <div className="container mx-auto px-5 md:px-10">
                <div className="px-5 py-32">
                    <p className="font-circular-web text-lg text-blue-50">Into the Metagame Layer</p>

                    <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor enim laudantium nihil obcaecati
                        odit
                        officiis pariatur perferendis quasi rem vitae?
                    </p>
                </div>

                <BentoTilt className="border-hsla relative mb-7 w-full h-96 md:h-[65vh] overflow-hidden rounded-md">
                    <BentoCard
                        src="videos/feature-1.mp4"
                        title={<>radia<b>n</b>t</>}
                        description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus illo in iusto nulla saepe vero!"
                    />
                </BentoTilt>
                <div className="grid h-[135vh] grid-cols-2 grid-rows-3 gap-7">
                    <BentoTilt className="bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2">
                        <BentoCard
                            src="videos/feature-2.mp4"
                            title={<>zig<b>m</b>a</>}
                            description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestiae, provident."
                        />
                    </BentoTilt>
                    <BentoTilt className="bento-tilt_1 row-span-1 md:col-span-1">
                        <BentoCard
                            src="videos/feature-3.mp4"
                            title={<>n<b>e</b>xus</>}
                            description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Necessitatibus, reprehenderit."
                        />
                    </BentoTilt>
                    <BentoTilt className="bento-tilt_1 md:col-span-1">
                        <BentoCard
                            src="videos/feature-4.mp4"
                            title={<>az<b>u</b>l</>}
                            description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Necessitatibus, reprehenderit."
                        />
                    </BentoTilt>
                    <BentoTilt className="bento-tilt_2">
                        <div className="flex size-full flex-col justify-between bg-violet-300 p-5">
                            <h1 className="bento-title special-font max-w-64 text-black">
                                Mor<b>e</b> Com<b>i</b>ng S<b>o</b>on!
                            </h1>
                            <TiLocationArrow className="m-5 scale-[5] self-end"/>
                        </div>
                    </BentoTilt>
                    <BentoTilt className="bento-tilt_2">
                        <video
                            src="/videos/feature-5.mp4"
                            loop
                            muted
                            autoPlay
                            className="size-full object-cover object-center"
                        />
                    </BentoTilt>
                </div>
            </div>
        </section>
    )
}
export default Features

import Button from "./Button.jsx";

const ImageClipBox = ({src, clipClass}) => {
    return (
        <div className={clipClass}>
            <img src={src} alt="Contact Clip Image"/>
        </div>
    )
}
const Contact = () => {
    return (
        <section id="contact" className="w-screen min-h-96 my-20 px-10">
            <div className="relative py-24 rounded-lg bg-black text-blue-50 sm:overflow-hidden">
                <div className="absolute -left-20 top-0 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
                    <ImageClipBox
                        src="/img/contact-1.webp"
                        clipClass="contact-clip-path-1"
                    />
                    <ImageClipBox
                        src="/img/contact-2.webp"
                        clipClass="contact-clip-path-2 lg:translate-y-40 translate-y-60"
                    />
                </div>
                <div className="absolute -top-40 left-20 w-60 sm:top-1/2 md:left-auto md:right-10 lg:top-20 lg:w-80">
                    <ImageClipBox
                        src="/img/swordman-partial.webp"
                        clipClass="absolute md:scale-125"
                    />
                    <ImageClipBox
                        src="/img/swordman.webp"
                        clipClass="sword-man-clip-path md:scale-125"
                    />
                </div>
                <div className="relative flex flex-col items-center text-center z-50">
                    <p className="font-general text-[10px] uppercase">
                        Join Zentry
                    </p>
                    <p className="w-full mt-10 special-font font-zentry text-5xl leading-[0.9] md:text-[6rem]">
                        Let&lsquo;s b<b>u</b>ild a<br/>new <b>e</b>ra of<br/>gaming t<b>o</b>gether
                    </p>
                    <Button title="Contact Us" containerClass="mt-10 cursor-pointer"/>
                </div>
            </div>
        </section>
    )
}
export default Contact

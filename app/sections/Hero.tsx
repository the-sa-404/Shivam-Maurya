import Image from "next/image";
import Icon from "../../public/coding.png"
import React from "react";
import { Download, Workflow } from "lucide-react";

export default function Hero() {
    
    return (
        <main className="w-full h-screen flex flex-col-reverse lg:flex-row px-5 md:px-10">
            <section id="image" className="w-full lg:w-[50%] h-full flex flex-col items-start justify-center gap-5 md:gap-8 md:pl-10">
                <div id="sub-title" className="w-fit h-fit bg-gray-300/30 px-4 py-1 rounded-xl font-thin text-sm">
                    <p>🟢 Developing & Designing</p>
                </div>
                <div id="title" className="w-full md:w-[90%] pt-2 md:pt-5">
                    <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold">Hi, I'm Shivam Maurya.</h1>
                </div>
                <div id="about" className="w-[90%] md:w-[75%] pt-3 md:pt-5">
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Labore, aliquam! Quos error assumenda voluptates perspiciatis ipsa magni, officiis sit odio est laboriosam doloremque ut voluptatibus corrupti. Animi fugit quasi tenetur?</p>
                </div>
                <div id="cta" className="w-full flex items-center justify-start gap-5 pt-3 md:pt-6">
                    <button className="px-3 py-2 bg-amber-50 text-black rounded-md font-semibold flex items-center justify-center gap-2"><Workflow/> View Work</button>
                    <button className="px-3 py-2 border border-amber-50 text-white rounded-md font-semibold flex items-center justify-center gap-2"><Download/> Download resume</button>
                </div>
            </section>
            <section id="context" className="w-full lg:w-[50%] h-full flex items-center justify-center pt-8">
                <Image src={Icon} alt="Icon"></Image>
            </section>
        </main>
    )
}
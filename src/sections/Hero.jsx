
import { Button } from "@/components/Button";
import { ArrowRight, Download,ChevronDown, } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderBotton";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

const skills = [
    "React",
    "Tailwind CSS",
    "Python",
    "PostgreSQL",
    "MongoDB",
    "Flutter",
    "Django",
    "Git",
    "Github",
];

export const Hero = () => {
    return <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Bg*/}
        <div className="absolute inset-0">
            <img src="../assets/hero.jpg"
            alt="Heroimage"
            className="w-full h-full object-cover opacity-40" />
            <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background"/>
            </div>

        {/* green Dots */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(10)].map((_, i) => (
                <div className="absolute w-1.5 h-1.5 rounded-full opacity-60"
                style={{
                    backgroundColor: "#2082A6",
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animation: `slow-drif ${15 + Math.random() * 20}
                    s ease-in-out infinite`,
                    animationDelay: `${Math.random() * 5}s`,
            }}
            />
                ))}
        </div>
        {/* Content */}
        <div className="container mx-auto px-6 pt-32 pb-20 relative z-10"> 
            <div className="grid lg:grid-cols-2 gao-12 items-center  ">
                {/* left Column - Text Content */}
                <div className="space-y-8">
                    <div className="animate-fade-in">
                        <span className="inline-felx items-center gap-2 px-4 py-2 rounded_full glass text-sm text-primary">
                            <span className="w-2 h-2 bg-primary rounded-full animate-pulse">
                            Desarollador de Software
                            </span>
                        </span>
                    </div>
                    {/* Headline */}
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                            Craftting <span className="text-primary glow-text">digital</span>
                            <br />
                            experiensias con
                            <br />
                            <span className="font-serif italic font-normal text-white">
                                precision
                            </span>
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-800">
                            Soy un apasionado desarollador de software con experiencia en la creación de aplicaciones web y móviles. Me especializo en el desarrollo frontend utilizando tecnologías como React, Tailwind CSS y Next.js, pero también tengo experiencia en el desarrollo backend con Node.js y Express. Mi objetivo es crear experiencias digitales atractivas y funcionales que resuelvan problemas del mundo real.
                        </p>
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-wrap  gap-4 animate-fade-in animation-delay-300">
                        <Button size="lg">Contactame <ArrowRight className="w-2 h-2"/></Button>
                        <AnimatedBorderButton Download className="w-5 h-5">
                            Descargar CV
                        </AnimatedBorderButton>
                    </div>
                    {/* Social links */}
                    <div>
                        <span>Sigueme</span>
                        {[
                            { icon: FaGithub, href: "#" },
                            { icon: FaLinkedin, href: "#" },
                            { icon: FaXTwitter, href: "#" }
                        ].map((social, idx) => {
                            const IconComponent = social.icon;
                            
                            return (
                                <a 
                                    key={idx} 
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex p-2 rounded-full glass hover:bg-primary/10 hover:text-primary items-center justify-center w-10 h-10 bg-background/50 text-primary transition-all duration-300"
                                >
                                    <IconComponent className="w-5 h-5" /> 
                                </a>
                            );
                        })}
                        
                        </div>
                        </div>
                {/* right Column - Profile image */}
                <div className="relative animate-fade-in animation-delay-300">
                    {/* profile image */}
                    <div className="relative max-w-md mx-auto">
                        <div
                        className="absolute inset-0
                        rounded-3xl bg-linear-to-br
                        from-primary/30 via-transparent
                        to-primary/10 blur-2xl animate-pulse-glow"
                        />
                        <div className="relative glass rounded-3xl p-2 glow-border">
                            <img src="/path/to/profile-image.jpg" alt="Profile" className="w-full aspect-4/5 object-cover rounded-2xl" />

                        {/* Floating badge */}
                        <div className="absolute -bottom-4 -right-4 glass rounded- px-4 py-3 animate-float">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"/>
                                <span className="text-sm font-medium">Stats</span>
                                
                            </div>
                        </div>
                        {/* Stats badge */}
                        <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3  animate-float animation-delay-200">
                            <div className="text-2xl font-bold text-primary">5+</div>
                            <div className="text-xs text-muted-foreground">Years Exp.</div>
                        </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Skills Section */}
            <div className="mt-20 animate-fade-in animation-delay-600">
                <p className="text-sm text-muted-foreground mb-6 text-center">Tecnologias con las que tengo experiencia:
                </p>
                <div className="relative overflow-hidden">
                    <div className="flex animate-marquee">
                        {[...skills,...skills].map((skill, idx) => (
                            <div key={`${skill}-${idx}`} className="flex shrink-0 px-8 py-4 ">
                                <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transmition-colors">{skill}</span>
                            </div>
                        ))}</div>
                </div>
            </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2
        animate-fade-in animation-delay-800">
            <a href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <span className="text-xs uppercase tracking-wider">scroll</span>
                <ChevronDown className="w-6 h-6 animate-bounce"/>
            </a>
        </div>
    </section>

}
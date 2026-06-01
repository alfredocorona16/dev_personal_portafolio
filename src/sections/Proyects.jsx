import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { AnimatedBorderButton } from "../components/AnimatedBorderBotton";

const proyects = [
    {
        title: 'Perro Caffe',
        description:'A modern coffee shop app with a focus on user experience and seamless ordering.',
        image: '#',
        tags: ['Flask', 'Python', 'Firebase'],
        link: '#',
        github:'#'
    },

     {
        title: 'Punto de venta Tienda SAGS',
        description:'A comprehensive point-of-sale system designed for retail businesses, offering inventory management, sales tracking, and customer relationship features.',
        image: '#',
        tags: ['Flask', 'Python', 'PostgreSQL'],
        link: '#',
        github:'#'
    },
]

export const Proyects = () => {
    return <section id="proyects" className="py-32 relative overflow-hidden ">
        {/* bg glows   */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5  rounded-full  blur-3xl "></div>
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-highlight/5  rounded-full  blur-3xl "></div>
        <div className="container mx-auto px-6 relative z-10"></div>
        {/* section header */}
        <div className="text-center mx-auto max-w-3ml mb-16">
            <span className="text-secondary-foreground text-ms font-medium tracking-wider uppercase animate-fade-in">Trabajos Futuros </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-200 text-secondary-foreground">
                 Mis Proyectos
                <span className="font-serif italic font-n   ormal text-white">
                    {" "}
                      make an inpact </span>
            </h2>
            <p className="text-muted-foreground animate-fade-in animation-delay-200">
                Una selección de proyectos personales y colaborativos que reflejan mi pasión por el desarrollo de software y mi compromiso con la innovación tecnológica. Cada proyecto es una oportunidad para aprender, experimentar y contribuir a la comunidad tecnológica, demostrando mi capacidad para crear soluciones efectivas y creativas en el mundo del desarrollo de software.
            </p>
        </div>
        {/* project cards */}
        <div className="grid md:grid-cols-2 gap-8">
        {proyects.map((project, idx) => (
            <div key={idx} className="group-glass rounded-2xl overflow-hidden md:row-apan-1 animate-fade-in" style={{animationDelay: `${(idx + 1) * 100}ms`}}>
                {/* image */}
                <div className="relative overflow-hidden ascept-video">
                    <img src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transfrom duration-700 group-hover:scale-110"/> 
                    <div className="absolute inset-0 bg-linear-to-t from-card via-card/50 to-transparent opacity-60">
                    {/* Overlay Links */}
                    <div className="absolute insert-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 trancition-opacity durations-300">
                        <a href={project.link} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all">
                            <ArrowUpRight className="w-5 h-5"/>
                        </a>

                        <a href={project.github} className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all">
                            <FaGithub className="w-5 h-5"/>
                        </a>
                    </div>
                    </div>
                    {/* Content */}
                    <div className="p-6 space-y-4">
                        <div className="flex items-start justify-between">
                            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{project.title}</h3>
                            <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:tranlate-x-1 group-hover:translate-y-1 transition-all"/>
                        </div>
                        <p className="text-muted-foreground text-ms">{project.description}</p>
                        <div className="flex flex-wrap gap-2">{project.tags.map((tag, tagIdx)=>(
                            <span key={tagIdx}
                            className="px-4 py-1.5 rounded-full bg-surface text-ms font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300">{tag}</span>
                        ))}
                        </div>
                    </div>
                </div>
            </div>
))}

        {/* view all CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
            <AnimatedBorderButton>
            View All Proyects
            <ArrowUpRight className="w-5 h-5"/>
            </AnimatedBorderButton>
        </div>

        </div>
         </section>
}
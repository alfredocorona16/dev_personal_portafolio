import { Code2, Rocket } from "lucide-react"

const highlights =[
    {
        icon: Code2,
        title: "Desarollador Full Stack",
        description: "Experiencia en desarrollo de aplicaciones web y móviles utilizando tecnologías como React, Django y Flutter."
    },
    {
        icon: Rocket,
        title: "Entusiasta de la Innovación",
        description: "Apasionado por explorar nuevas tecnologías y tendencias en el desarrollo de software para crear soluciones innovadoras."
    }
]

export const About = () => {
    return <section id="about" className="py-32 relative overflow-hidden ">
                <div className="container mx-auto px-6 relative z-10">
                    <div className= "grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left Column */}
                        <div className="space-y-8">
                            <div className="animate-fade-in">
                            <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">Sobre mi </span>
                            </div>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
                            Build the future
                            <span className="font-serif italic font-normal text-white"> one compnent at a time </span>
                        </h2>

                        <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
                            <p>
                            Soy un apasionado estudiante de Ingeniería en Desarrollo de Software en la Universidad Tecnológica de Tlaxcala, enfocado en el ecosistema full-stack. Me especializo en la construcción de aplicaciones web y móviles modernas utilizando tecnologías como React, Tailwind CSS y Flutter, combinándolas con arquitecturas eficientes en el backend.
                            </p>

                            <p>
                            Mi objetivo es diseñar experiencias digitales que resuelvan problemas del mundo real mediante código limpio, escalable y seguro. Además del desarrollo de software, mantengo un fuerte interés en la ciberseguridad, aplicando buenas prácticas de análisis estático y encriptación para garantizar la integridad de cada proyecto que construyo.
                            </p>
                            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-200">
                                <p className="text-lg font-medium italic text-foreground">
                                Mi misión es fundar y consolidar soluciones tecnológicas a través de software móvil y web a medida, que optimicen la administración y operación tanto del sector público como privado. Me comprometo a impulsar la transformación digital mediante el desarrollo ágil, la innovación constante en interfaces y la implementación de altos estándares de calidad y ciberseguridad para generar un impacto positivo en el entorno empresarial actual.
                                </p>
                            </div>
                        </div>
                        {/* righ Column - Highlights */}
                        <div className="grid sm:grid-cols-2 gap-6">
                            {highlights.map((item, idx)=>(
                                <div key={idx} className="glass p-6 rounded-2xl animate-fade-in" style={{animationDelay: `${(idx + 1) * 100}ms`}}>

                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                                    <item.icon className="w-6 h-6 text-primary"/></div>
                                    <h3 className="text-lg font-semibold mb-2 ">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                            ))}
                            </div>
                    </div>
                </div>
            </section>
}
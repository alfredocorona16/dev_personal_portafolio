import { Mail, Phone, Send } from "lucide-react";
import { Button } from "@/components/button";
import { useState } from "react";
import emailjs from "@emailjs/browser"

const contactInfo = [
    {
        icon: Mail,
        label: "Email",
        value: "",
        href: "mailto"
    },
    {
        icon: Phone,
        label: "Phone",
        value: "",
        href: "tel"
    }
]


export const Contact = () => {
const [formData, setFormData] = useState({
    name:"",
    email:"",
    message:""
}
);

const [isLoading, setIsLoading] = useState(false);
const [submitStatus, setSubmitStatus] = useState({
    type: null,
    message:"",
})

const handleSumit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setSubmitStatus({ type: null, message: "" }); 
    try{

        

    } catch (err) {

    } finally {
        setIsLoading(false)
    }

};
    return(
        <section id="contact" className="py-32 relative overflow-hidden"> 
            <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-1/4 left-1/4 w-96 h-96  bg-primary/5 rounded-full blur-3xl"/>
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-highlight/5 rounded-full blur-3xl"/>
            </div>
            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
                        Get in touch
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
                        Let,s work together{" "}
                        <span className="font-serif italic font-normal text-white">
                        Something great.
                        </span>
                        </h2>
                        <p className="text-secondary-foreground animate-fade-in animation-delay-200">
                        Whether you have a question or want to start a project, my inbox is always open. I will try my best to get back to you!
                        </p>
                    </div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    <div className="glass p-8 rounded-3xl border border-primary/30 animate-fade-in animation-delay-300">
                        <form className="space-y-6" onSubmit={handleSumit}>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                                <input id="name" type="text" required placeholder="Your name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"/>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                                <input id="email" type="email" required placeholder="Your email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}  className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"/>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>  
                                <textarea id="message" rows="5" required placeholder="Your message" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"/>
                            </div>

                            <Button className="w-full" type="submit" size="lg">
                                Send Message
                                <Send/>
                            </Button>

                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Proyects } from "@/sections/Proyects";
import { Experience } from "@/sections/Experience";
import { Textimonials } from "@/sections/Textimonials";
import { Contact } from "@/sections/Contact";
import { Navbar } from "@/layout/Navbar";

function App() {
  
  return <div className="min-h-screen overflow-x-hidden">
    <Navbar/>
      <main> 
       <Hero/>
       <About/>
       <Proyects/>
       <Experience/>
       <Textimonials/>
       <Contact/>
      </main>
  </div>
}

export default App
    
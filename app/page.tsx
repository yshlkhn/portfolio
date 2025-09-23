
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Projects from "@/components/projects";


export default function Home() {
  return (
 <div className="flex flex-col w-full ">
  
  <Header/>
  <Hero/>
  <About/>
  <Projects/>
  <Contact/>
  <Footer/>
 </div>
  );
}

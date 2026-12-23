import About from "./components/About"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import Article from "./components/Article"
const HomePage = () => {
  return (
    <div className="w-full h-full bg-[url('./public/background.jpg')] bg-center bg-cover bg-no-repeat">
      <Navbar/>
      <Hero/>
      <About/>
      <Article />
    </div>
  )
}

export default HomePage
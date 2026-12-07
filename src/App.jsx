import Certifications from "./components/Certifications";
import Connect from "./components/Connect";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Journey from "./components/Journey";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

function App() {
  return (
    <>
      <Navbar />
      <div className="w-full max-w-4xl mx-auto">
        <Home />
        <Projects />
        <Skills />
        <Certifications />
        <Journey />
        <Connect />
      </div>
      <Footer />
    </>
  );
}

export default App;

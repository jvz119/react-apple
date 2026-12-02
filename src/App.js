import "./Components/Style.css"
// // import "./Components/bootstrap.css"
import  Header from "./Components/Header";
// import Section1 from "./Components/Section1";
// import Section2 from "./Components/Section2";
// import Section3 from "./Components/Section3";
// import Section4 from "./Components/Section4";
// import Section5 from "./Components/Section5";
// import Section6 from "./Components/Section6";
// import Section7 from "./Components/Section7";
import Footer from "./Components/Footer";
// import AppleYouTubeAPI from "./Components/AppleYouTubeAPI";
import RoutesContainer from "./Components/RoutesContainer";


function App() {
  return (
        <>
    <Header/>
      <RoutesContainer/>
    <Footer/>
    </>
  );
}

export default App;

// everything shd be inside parent container nothing can beout side that container 

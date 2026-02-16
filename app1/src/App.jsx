import './App.css'
import Header from "./components/Header"

import University from "./components/University"
import Footer from "./components/Footer"

  function App() {

  return (
<>
<Header title="University Information Portal"/>
<div className="container">
        <University name="Delhi University" location="Delhi" fees="50,000" image="/images/du.jpg"/>
        <University name="Mumbai University" location="Mumbai" fees="60,000" image="/images/mumbai.jpg"/>
        <University name="KIET Group of Institutions" location="Ghaziabad" fees="1,20,000" image="/images/kiet.png" />
        <University name="Amity University" location="Noida" fees="2,50,000" image="/images/amity.jpg"/>
      </div>
  
  <Footer />
 
  
   
  
 
</>
  );
}


export default App
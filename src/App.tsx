import {useState} from "react";
import Search from "./Component/Search.tsx";
const App = () => {
    const [SearchValue, SetSearchValue] = useState("")
  return (

      <main>
          <div className="pattern"/>

          <div className="wrapper">
            <header>
                <img src="/hero-img.png" alt="hero image"/>
                <h1>Find <span className="text-gradient">Movies</span>You'll Enjoy Without the Hassle</h1>
            </header>
              <Search SearchValue = {SearchValue} SetSearchValue = {SetSearchValue}/>
          </div>



      </main>

)
};

export default App;

import { useState } from "react";
import { createContext } from "react";
export const ThemeContext = createContext();


import "./theme.css";


function Theme(){


    const [light,setLight] = useState(true);

    
    return (

        <>
    <div className="box">

        <h3>Theme Context</h3>
        <button></button>
    </div>

        </>
    );
}


export default Theme;
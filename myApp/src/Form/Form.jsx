import {useState} from "react";
import "./form.css";

function Form(){
    
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleForm = (e) => {
        e.preventDefault();
    }

    if(username & email & password == ""){
        alert("All fields are required!");
    }else{
        alert("The form has been submitted Shukria");
        setUsername("");
        setEmail("");
        setPassword("");

    }

    return (
        <div className="form-box">
        
        <h1>Form Control in ReactJS</h1>
        <form onSubmit={handleForm}>
            <div className="input-box">
                <input type="text" placeholder="your username" value={username} onChange={(e)=> setUsername(e.target.value)}/>
                <br />
                <input type="email" placeholder="your password" value={email} onChange={(e)=> setEmail(e.target.value)} />
                <br />
                <input type="password" placeholder="Enter Password" value={password} onChange={(e)=> setPassword(e.target.value)} />
                <br />
                <input type="submit" value="submit" />

            </div>
        </form>

        <div className="user-data">
            <h2>Username:{username} </h2>
            <h2>Password:{password} </h2>
            <h2>Email:{email} </h2>
        </div>
        </div>


    );
}

export default Form;
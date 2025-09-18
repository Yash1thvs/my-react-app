import { useState } from "react";

function LoggedIn() {
    const [loggedIn, setLoggedIn] = useState(false);

    const isLoggedIn = () => setLoggedIn(prev => !prev);

    return(
        <div style={{ textAlign: "center" }}>
            <h1>{loggedIn ? "Please Login" : "Hi, Yashvanth"}</h1>
            <button onClick={isLoggedIn}>{loggedIn ? "Login" : "LogOut"}</button>
        </div>
    )
}

export default LoggedIn;
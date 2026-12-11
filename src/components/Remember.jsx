import React,{useState} from 'react'

const Remember = () => {
    const [email,setEmail] = useState(
    localStorage.getItem("email") || ""
    );

    const [password,setPassword] = useState("");

    const [remember,setRemember] = useState(
        localStorage.getItem("email") !== null
    );

    const handleSubmit = (e) => {e.preventDefault();

        if (remember) {
            localStorage.setItem("email",email);
        } else {
            localStorage.removeItem("email");
        }

        alert("Login Successful!");
    };

  return (
    <div>
         <h1>Login Form</h1>
            <form onSubmit={handleSubmit}>
                <input type="email" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)}
                    required/>

                <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)}
                    required/>

                <label>
                    <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)}
                    />
                    Remember Me
                </label>

                <button type="submit">Login</button>
            </form>
    </div>
  )
}

export default Remember
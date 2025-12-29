import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth as getAuth}  from "./firebase";

import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    console.log("Login attempt with:", { email, password });
          // Firebase Login logic

    const auth = getAuth;

    signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    const user = userCredential.user;

    console.log("User logged in:", user);
        navigate("/");

  })
  .catch((error) => {
    const errorCode = error.code;

    const errorMessage = error.message;
          setError(errorMessage);

    console.error("Login error:", errorCode, errorMessage);
  });

  };

   const signupWithGoogle = () => {    
  const auth = getAuth;
  const provider = new GoogleAuthProvider();
  
  signInWithPopup(auth, provider)
    .then((result) => {
      // This gives you a Google Access Token. You can use it to access the Google API.
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const token = credential?.accessToken;
      // The signed-in user info.
      const user = result.user;
      console.log("User signed up with Google:", user);
  
      // IdP data available using getAdditionalUserInfo(result)
              navigate("/");
  
      // ...
    }).catch((error) => {
      // Handle Errors here.
      const errorCode = error.code;
      const errorMessage = error.message;
      // The email of the user's account used.
      const email = error.customData.email;
      // The AuthCredential type that was used.
      const credential = GoogleAuthProvider.credentialFromError(error);
      setError(errorMessage);
  
      console.error("Error during Google sign up:", errorCode, errorMessage);
      // ...
    });
    }

  return (
    <div className="card">
      <h1>Login</h1>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn">Login</button>
       
      </form>
             <span> Sign up With Google ?  </span> <button onClick={signupWithGoogle}> Google </button>
 <p>
          Don't have an account? <a href="/signin">Sign up</a>
        </p>
    </div>
  );
};

export default Login;

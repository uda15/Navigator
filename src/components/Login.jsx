
import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function hendalsubmit(e) {
    e.preventDefault();

    const logininfo = {
      email,
      password,
    };
    
    const name = [];

    name.push(logininfo)

    localStorage.setItem('token', JSON.stringify(name));


  }

  return (
    <>
      <form onSubmit={hendalsubmit}>
        <input
          type="text"
          value={email}
          placeholder="enter your emil"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          value={password}
          placeholder="enter your password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <input type="submit" value="Login" />
      </form>
    </>
  );
};

export default Login;

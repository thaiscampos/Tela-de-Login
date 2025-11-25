import React from "react";
import { FaUser, FaLock } from "react-icons/fa";
import { useState } from "react";
import "./Login.css"

const Login = () => {

  const [username, setUsername] = useState("");
  const [password,setPassword] = useState("");
  const handleSubmit = (event) => {
     event.preventDefault();
    console.log("Envio");
    console.log(username,password)
   
  }

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <h1>Acesse o Sistema</h1>
        <div className="input-field">
          <FaUser className="Icon" />
          <input  type="email" placeholder="Digite o email"
          onChange={(e)=> setUsername(e.target.value)} />
        </div>
        <div className="input-field">
          <FaLock className="Icon" />
          <input  type="password" placeholder="Digite a senha" onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <div className="recall-forget">
          <label htmlFor="">
            <input type="checkbox" />
            Lembrer de mim?
            <a href="#">Esqueceu a senha?</a>
          </label>
        </div>
        <button>Entrar</button>
        <div className="signup-link">
          <p>
            Não tem uma conta? <a href="#">Registrar</a>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;

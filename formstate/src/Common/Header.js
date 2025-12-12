import { NavLink } from "react-router-dom";
//import { useState } from 'react';

const Header = () => {
  //let [show, setShow] = useState(false);
  
  return (
    <header className='header'>
      <NavLink to={"/"}>
      {" "}
      <img 
        src="https://tse1.mm.bing.net/th/id/OIP.ml6LEvPrk6HTHqCl6l_IAQHaEO?pid=Api&P=0&h=180"
        alt="logo"
      ></img>
      </NavLink>

      <div className='links'>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/student">Student</NavLink>
        <NavLink to="/registration">Registration</NavLink>
        </div>
    </header>
  );
};

export default Header;
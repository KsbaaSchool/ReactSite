import { NavLink, Outlet } from "react-router"
import React, { createContext, useContext, useState } from 'react'
import { buttontextContext } from "./TestLayout"
import { ingelogdAScontext } from "../loginstuff/Gebruikerscontext";



export default function RoutLayout() {

const tekstje = useContext(buttontextContext);

const {gebruiker} = useContext(ingelogdAScontext);

  return (

    <div className="root-layout">

 <header>
<nav>
<h1>{tekstje}</h1>

<NavLink to="/">Homepje </NavLink>

<NavLink to="faa">ABOUT </NavLink>

<NavLink to="fam">test</NavLink>

<NavLink to="logout">LOG UIT</NavLink>

{!gebruiker && 
<>
<p>nog geen account?: </p>
<NavLink to="register">registreer hier!</NavLink> 
</> 
}
</nav>
</header> 

<main>

<Outlet/>

</main>

    </div>

)
}

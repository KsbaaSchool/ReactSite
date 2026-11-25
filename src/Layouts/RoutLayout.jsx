import { NavLink, Outlet } from "react-router";
import React, { createContext, useContext, useState } from "react";
import { buttontextContext } from "./TestLayout";
import { ingelogdAScontext } from "../loginstuff/Gebruikerscontext";
import loguit from "../loginstuff/loguit";
import Button from "../Buttons/Button";

export default function RoutLayout() {
  const tekstje = useContext(buttontextContext);

  const { gebruiker, setgebruiker } = useContext(ingelogdAScontext);

  return (
    <div className="root-layout">
      <header>
        <nav>
          <h1>{tekstje}</h1>
          <NavLink to="/">Homepje </NavLink>
          <NavLink to="faa">ABOUT </NavLink>
          {!gebruiker && <NavLink to="loginpagina">Login</NavLink>}

          {gebruiker && (
            <button
              onClick={() => {
                loguit();
                setgebruiker(null);
              }}
            >
              LOG UIT
            </button>
          )}
          {!gebruiker && (
            <>
              <p>nog geen account?: </p>
              <NavLink to="register">registreer hier!</NavLink>
            </>
          )}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

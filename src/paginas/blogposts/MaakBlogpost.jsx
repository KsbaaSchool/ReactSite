import React, { useState } from "react";
import { maakBlogpost } from "../../api/blogpost";

export default function MaakBlogpost() {
  const [melding, setmelding] = useState("");

  async function postBlogpost(e) {
    e.preventDefault();
    const form = e.target;

    const formdata = new FormData(form);

    try {
      const antwoord = await maakBlogpost(
        formdata.get("titel"),
        formdata.get("inhoud"),
        formdata.get("publicatiedatum"),
      );

      if (antwoord.status === 403) {
        setmelding(antwoord.status + ": je mag hier niet zijn");
      } else if (!antwoord.ok) {
        setmelding(
          antwoord.status +
            ": verkeerde waarde(s) ingetikt, waarschijnlijk de datum is fout, de datum moet zo: JJJJ-MM-DD",
        );
      } else {
        setmelding("gelukt! Blogpost is aangemaakt!");

        console.log(await antwoord.json());
      }
    } catch (error) {
      setmelding(error.message);
    }
  }

  return (
    <div>
      <form onSubmit={postBlogpost}>
        <label htmlFor="titel">tik hier de titel van het blogpost:</label>
        <input id="titel" name="titel"></input>
        <br></br>
        <label htmlFor="inhoud">de inhoud:</label>
        <input id="inhoud" name="inhoud"></input>
        <br></br>
        <label htmlFor="publicatiedatum">publicatiedatum:</label>
        <input id="publicatiedatum" name="publicatiedatum"></input>
        <br></br>

        <button> sumbit</button>

        <br></br>

        <b>
          <p>{melding}</p>
        </b>
      </form>
    </div>
  );
}

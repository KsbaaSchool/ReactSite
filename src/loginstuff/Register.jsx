import React, { useState } from 'react'
import { ingelogdAScontext } from './Gebruikerscontext'
import { useNavigate } from 'react-router';








export default function Register() {


const [eersteWW, setEersteWW] = useState("")
const [email, setEmail] = useState("");
const [wachtwoord, setWachtwoord] = useState("");
const navigate = useNavigate();
 const [komenNietOvereen, setKomenNietOvereen] = useState(false);


async function register(e){

    e.preventDefault();




const formdata = new FormData(e.target);

const ww1 = formdata.get("eersteWW")
const ww2 = formdata.get("tweedeWW")

if (ww1 === ww2){
    setKomenNietOvereen(false);

    setEmail(formdata.get("email"))
    setWachtwoord(ww1)
    try{
        console.log("ik ben in de try en gefetchefd")
const antwoord = await fetch("/Account/register", {
method: "Post",
headers: { 'Content-Type' : 'application/json' },
body: JSON.stringify({
email : email,
wachtwoord : wachtwoord 

}
)});

if (antwoord.status == 405) { console.log("ongeldige invoer, minimaal 1 hoofdletter, en cijfer en vreemdetekent")}
else if (!antwoord.ok)
{
    console.log(antwoord.status + " user bestaat al")
}
else  {
console.log("succesvol ingelogd");

navigate("/loginpagina");
}






    } catch (error){

        console.log(error)
    }
} else {setKomenNietOvereen(true)}

}

  return (
    <div>
<form onSubmit={register}>

    <label htmlFor="email"> tik een email in</label> <br/>
<input type="email" name="email" ></input>
<br/>
    <label htmlFor="wachtwoord"> tik een wachtwoord in</label> <br/>
<input type="password" name="eersteWW"></input> <br/>

   <label htmlFor="wachtwoord"> tik nog een keer je wachtwoord in</label> <br/>
<input type="password" name="tweedeWW"></input>
<br/>
{komenNietOvereen && <b color='red'>wachtwoorden komen niet overeen!!!</b>}
<br/>
<button>Registreer</button>
</form>
   </div>
  )
}

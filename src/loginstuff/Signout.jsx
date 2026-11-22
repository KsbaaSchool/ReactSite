import { useNavigate } from "react-router";


export function Signout() {
  const navigate = useNavigate();

  async function loguit(){
try{
const antwoord = await fetch("/Account/signout",{
method: "POST",
})

if (!antwoord.ok){

console.log("kan niet uitloggen, probeer het later nog een keer " + antwoord.status)

}
console.log("succesvol uitgelogd")
navigate("/loginpagina");

} 
catch (error){ console.log(error)}

  }

  loguit();
}

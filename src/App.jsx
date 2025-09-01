import { useState } from 'react';
import './App.css'

function App(){

 var nome = "Charles";

 const [name, setName] = useState("Valor Inicial");
 const [sobrenome, setSobrenome] = useState("")

    function mudarSobrenome(event){
      setSobrenome(event.target.value)
    }
 
   
   function mudarNome(event){
    nome = event.target.value;
    setName(event.target.value)
   }

  return(
    <>
      <p>Informe seu nome</p>
      <input onChange={mudarNome}/>
      <input onChange={mudarSobrenome}/>
      <p>{nome}</p>
      <p>Agora via useState: {name} {sobrenome}</p>
    </>
  )
}

export default App
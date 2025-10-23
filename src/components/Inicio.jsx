import styles  from '../css/inicio.module.css'
import { useState, useEffect } from 'react'
import Imagem from '../assets/img/imagem.jpg'
const Inicio = () => {

  // HOOK - useState
  const [isVisible, setIsVisible]=useState(true);

  //HOOK - useEffect
  useEffect(()=>{
    const timer = setTimeout(()=>{
        setIsVisible(false)
    },3000)
    // limpa o timer se o componente for desmontado
    return ()=>clearTimeout(timer)
  },[])
  
  

  return isVisible ? (
    <div id="inicio" className={styles.inicio}>
      <h1 id="titulo" className={styles.titulo}>Bem-Vindo ao Sistema</h1>
      <p id="texto" className={styles.texto}>
        Com Grandes Código vem grandes Bugs
      </p>
      <img src={Imagem} alt="Imagem"/>
    </div>
  ):null;
}

export default Inicio
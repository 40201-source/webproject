import {useState} from 'react';
import './App.css';
import varesa from "./assets/varesa.png";
import zibai from "./assets/zibai.png";
import fundo from "./assets/fundo.png"; 
import person from "./assets/person.png";
import search from "./assets/search.png";
import menu from "./assets/menu.png";

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <main>
    <section id='window' className="window">
  <div className="nome">
    <span>ivyoliveira.exe</span>
  </div>

  <div className="content">
    Genshin builds  ୭ ˚. ₍ᐢ. .ᐢ₎ ₊˚⊹♡
  </div>
</section>
<input type="text" className="campo" placeholder="Pesquisar... ⌕" />
<section className= 'Varesa'>
  <div className="b1">
    <span>Varesa build - overload </span>
  </div>
  <h1> Varesa, Mavuika, Iansan, Chevreuse</h1>
  <img className="varesa" src={varesa} alt=""></img>
</section>
<button className="botao1">Clique aqui para ver a build completa</button>

<section className= 'Zibai'>
  <div className="b2">
    <span>Zibai build - lunar crystallize </span>
  </div>
  <h2> Zibai, Linnea, Columbina, Illuga</h2>
  <img className="zibai" src={zibai} alt=""></img>
</section>
<button className="botao2">Clique aqui para ver a build completa</button>
<button className="botao3">
<img src={person} alt="Person" className="ic1"></img>
</button>
<button className="botao4">
<img src={search} alt="Search" className="ic2"></img>
</button>
<button className="botao5">
<img src={menu} alt="Menu" className="ic3"></img>
</button>
  </main>
    </>
  )
}
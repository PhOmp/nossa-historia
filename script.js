const fotos = [
  { arquivo: "fotos/23 de junho.jpg", data: "23 de junho", contexto: "Estavamos conversando e vc disse que estava nas altas.", sentimento: "Essa foi a primeira foto sua que eu recebi, eu achei muito fofo vc de avental, pensei: Nossa! Quero ela na minhda vida, quero ver ela assim  todos os dias da  minha vida ❤️" },
  { arquivo: "fotos/12 de julho.jpg", data: "12 de julho", contexto: "Vc me mandou fotos me perguntando qual estava mais bonita", sentimento: "Vc me perguntava: Qual está mais bonita? E eu pensava: É impossivel escolher!!! Lembro q eu queria colocar essa foto como papel de parede mas vc recusou com todas as forças kkkk e hj eu entendo o pq de ter feito isso (OBRIGADO 😂)." },
  { arquivo: "fotos/28 de julho.jpg", data: "28 de julho", contexto: "Intervalo vc estava me perturbando, como sempre kkk", sentimento: "Nessa foto da pra notar que eu claramente estava com vergonha, e muito calor kakakak. Mesmo com vergonha e querendo te dar um cascudo eu gostei muito da foto.(VC FICOU IGUAL UM NUNQUIDITU😊)" },
  { arquivo: "fotos/4 de agosto.jpg", data: "4 de agosto", contexto: "Vc queria arrumar o cabelo e me pediu para segurar o celular, não sou bobo então tirei a foto.", sentimento: "Durane o intervalo, nos estavamos de mãos dadas conversando, vc queria arrumar o cabelo, e eu tirei essa foto sua despercebida kkkk nós rimos muito e vc queria apagar a foto, claro que eu não deixei." },
  { arquivo: "fotos/4 de agosto 2.jpg", data: "4 de agosto", contexto: "Vc orgulhosa me mostrando que sua professora das altas tirou foto sua enquanto terminava sua pintura", sentimento: "Quando vc me mostrou essa foto eu abri um soriso e consegui sentir de casa a sua alegria por estar nesse lugar que te proporciona tanto conforto e alegria. (OBS: Esse seu coque é disparado meu penteado favorito 😍)" },
  { arquivo: "fotos/7 de agosto.jpg", data: "7 de agosto", contexto: "Passeio da Amanda!", sentimento: "Vc estava linda (mesmo com esse uniforme horrivel da escola kkk), decidi que queria uma foto sua, vc como sempre estava com muita vergonha kkkk. Essa é uma das minhas fotos favoritas 😁 " },
  { arquivo: "fotos/7 de agosto2.jpg", data: "7 de agosto", contexto: "Passeio da Amanda!", sentimento: "Sentamos no banco para tirar a foto... mas eu n conseguia parar de te olhar e pensar o quão gostoso é o seu cheiro, mas no final a foto ficou boa 😅" },
  { arquivo: "fotos/11 de agosto.jpg", data: "11 de agosto", contexto: "Intervalo! A gente tava mais intimos nesse dia.", sentimento: "Essa é sem duvidas a minha foto favorita de nos dois juntos ❤️😘" },
  { arquivo: "fotos/21 de agosto 2.jpg", data: "21 de agosto", contexto: "Interclasse, vc pegou meu celular.", sentimento: "Vc pegou meu celular pq eu n queria ir pra casa kkkk ai eu sentei e disse que so saia com meu celular, voce abriu a câmera e tirou a foto, pensei: Meu deus kkk essa menina é um Golden, ela n para 😅" },
  { arquivo: "fotos/22 de agosto.jpg", data: "22 de agosto", contexto: "Nós estavamos sentados e a Luísa apareceu com a câmera dela kkkj", sentimento: " A Luísa apareceu DU NADA, a gente ficou com vergonha, ela queria tirar uma foto de casal nossa kkj, ela tirou eu fiquei com vergonha vc tbm ficou. EU gosto muito dessa foto tbm 😍" },
  { arquivo: "fotos/28 de agosto.jpg", data: "28 de agosto", contexto: "Intervalo mais uma vez!", sentimento: "Nos estavamos abraçados no intervalo e vc tirou essa foto, gostei da atitude kkkk" },
  { arquivo: "fotos/28 de agosto 2.jpg", data: "28 de agosto", contexto: "Intervalo mais uma vez!", sentimento: "Nessa foto eu estava muito feliz, eu adoro essa foto😁 (Foco na sua pose de NUNQUIDITU)" },
  { arquivo: "fotos/15 de setembro.jpg", data: "15 de setembro", contexto: "Eu estava conversando som os meninos e vc estava com o meu celular.", sentimento: "Eu so  fui perceber que vc tirou foto quando peguei meu celular, vc estava se sentindo deslocada pq eu tava conversando com os meninos ao meu redor, essa foto me ajuda a lembrar de te incluir na conversa ou não te deixar de lado." },
  { arquivo: "fotos/16 de setembro.jpg", data: "16 de setembro", contexto: "Passeio da VIP!", sentimento: "Eu estava morto de jogar vôlei, procuramos um lugar para ficarmos a sós, fui brm folgado e deitei no seu colo kkkkk Essa foto me faz pensar que quero estar nos seu colo pelo resto da minha vida ❤️ " },
  { arquivo: "fotos/16 de setembro 2.jpg", data: "16 de setembro", contexto: "Passeio d VIP!", sentimento: "Eu estava muito confortável, adoro o seu carinho 😘😍" },
  { arquivo: "fotos/16 de dezembro.jpg", data: "16 de dezembro", contexto: "Vc claramente empolgada par ao baile decidindo o seu batom e maquiagem kkkk", sentimento: "Sinceramente eu me senti importante pra vc... Vc estava me perguntando qual eu acho mais bonito e qual combinaria mais com o seu vestido" }
];

const car = document.getElementById("carrossel");
car.innerHTML = fotos.map(f => `
  <section class="slide"><div class="conteudo">
    <div class="polaroid">
      <img src="${f.arquivo}" alt="Nossa foto de ${f.data}">
      <div class="data">${f.data}</div>
    </div>
    <p>${f.contexto}</p>
    <p class="sentimento">${f.sentimento}</p>
  </div></section>`).join("");

const slides = [...car.children];
let atual = 0;
function atualizar() {
  atual = Math.round(car.scrollLeft / car.clientWidth);
  slides.forEach((s, i) => s.classList.toggle("ativo", i === atual));
  document.getElementById("contador").textContent = `${atual + 1} de ${slides.length}`;
}
function ir(passo) {
  const i = (atual + passo + slides.length) % slides.length;
  car.scrollTo({ left: i * car.clientWidth, behavior: "smooth" });
}
document.getElementById("voltar").onclick = () => ir(-1);
document.getElementById("avancar").onclick = () => ir(1);
car.addEventListener("scroll", atualizar);
atualizar();

setInterval(() => {
  const c = document.createElement("span");
  c.className = "coracao";
  c.textContent = "♥";
  c.style.left = Math.random() * 100 + "vw";
  c.style.fontSize = 20 + Math.random() * 18 + "px";
  document.body.appendChild(c);
  setTimeout(() => c.remove(), 6000);
}, 450);

function ajustarAltura() {
  car.style.height = slides[atual].offsetHeight + "px";
}
car.addEventListener("scroll", ajustarAltura);
slides.forEach(s => new ResizeObserver(ajustarAltura).observe(s));
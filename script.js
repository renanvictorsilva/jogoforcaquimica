// FORCA QUÍMICA — dois jogadores, 10 palavras para cada participante.
// As palavras ficam sem acentos para facilitar o uso do teclado.

const BANK = [
{word:"OXIGENIO",category:"ELEMENTOS QUIMICOS",hint:"Gás essencial para a respiração da maioria dos seres vivos."},
{word:"HIDROGENIO",category:"ELEMENTOS QUIMICOS",hint:"É o elemento químico mais leve e faz parte da água."},
{word:"CARBONO",category:"ELEMENTOS QUIMICOS",hint:"Elemento presente nos seres vivos e no grafite do lápis."},
{word:"FERRO",category:"ELEMENTOS QUIMICOS",hint:"Metal importante para o transporte de oxigênio no sangue."},
{word:"OURO",category:"ELEMENTOS QUIMICOS",hint:"Metal precioso de símbolo Au."},
{word:"PRATA",category:"ELEMENTOS QUIMICOS",hint:"Metal de símbolo Ag, usado em joias e componentes."},
{word:"SODIO",category:"ELEMENTOS QUIMICOS",hint:"Elemento presente no sal de cozinha junto com o cloro."},
{word:"CALCIO",category:"ELEMENTOS QUIMICOS",hint:"Mineral importante para ossos e dentes."},
{word:"CLORO",category:"ELEMENTOS QUIMICOS",hint:"Elemento que, combinado ao sódio, forma o sal de cozinha."},
{word:"HELIO",category:"ELEMENTOS QUIMICOS",hint:"Gás leve usado para encher balões."},
{word:"COBRE",category:"ELEMENTOS QUIMICOS",hint:"Metal muito utilizado em fios elétricos."},
{word:"ALUMINIO",category:"ELEMENTOS QUIMICOS",hint:"Metal leve usado em latas e embalagens."},
{word:"NITROGENIO",category:"ELEMENTOS QUIMICOS",hint:"É o gás mais abundante na atmosfera terrestre."},
{word:"ENXOFRE",category:"ELEMENTOS QUIMICOS",hint:"Elemento amarelo, de símbolo S."},
{word:"POTASSIO",category:"ELEMENTOS QUIMICOS",hint:"Elemento importante para músculos e nervos."},
{word:"LITIO",category:"ELEMENTOS QUIMICOS",hint:"Metal leve muito usado em baterias recarregáveis."},

{word:"ATOMO",category:"ATOMOS E TABELA PERIODICA",hint:"Unidade básica que constitui os elementos químicos."},
{word:"PROTON",category:"ATOMOS E TABELA PERIODICA",hint:"Partícula do núcleo que possui carga positiva."},
{word:"ELETRON",category:"ATOMOS E TABELA PERIODICA",hint:"Partícula de carga negativa ao redor do núcleo."},
{word:"NEUTRON",category:"ATOMOS E TABELA PERIODICA",hint:"Partícula do núcleo que não possui carga elétrica."},
{word:"NUCLEO",category:"ATOMOS E TABELA PERIODICA",hint:"Região central do átomo."},
{word:"SIMBOLO",category:"ATOMOS E TABELA PERIODICA",hint:"Representação abreviada de um elemento, como O ou Fe."},
{word:"PERIODO",category:"ATOMOS E TABELA PERIODICA",hint:"Nome dado a cada linha horizontal da Tabela Periódica."},
{word:"FAMILIA",category:"ATOMOS E TABELA PERIODICA",hint:"Nome dado a cada coluna da Tabela Periódica."},
{word:"TABELA",category:"ATOMOS E TABELA PERIODICA",hint:"Organiza os elementos químicos em linhas e colunas."},
{word:"METAL",category:"ATOMOS E TABELA PERIODICA",hint:"Elemento geralmente bom condutor de calor e eletricidade."},
{word:"ISOTOPO",category:"ATOMOS E TABELA PERIODICA",hint:"Átomos do mesmo elemento com diferentes números de nêutrons."},
{word:"CAMADA",category:"ATOMOS E TABELA PERIODICA",hint:"Região de energia associada à distribuição dos elétrons."},

{word:"IONICA",category:"LIGACOES QUIMICAS",hint:"Ligação que envolve atração entre íons de cargas opostas."},
{word:"COVALENTE",category:"LIGACOES QUIMICAS",hint:"Ligação química caracterizada pelo compartilhamento de elétrons."},
{word:"METALICA",category:"LIGACOES QUIMICAS",hint:"Ligação que ocorre entre átomos de elementos metálicos."},
{word:"LIGACAO",category:"LIGACOES QUIMICAS",hint:"Interação que mantém átomos associados."},
{word:"ELETRONS",category:"LIGACOES QUIMICAS",hint:"Partículas que participam das ligações químicas."},
{word:"COMPARTILHAR",category:"LIGACOES QUIMICAS",hint:"O que os átomos fazem com elétrons em uma ligação covalente."},
{word:"TRANSFERENCIA",category:"LIGACOES QUIMICAS",hint:"Ocorre com elétrons na formação de íons em uma ligação iônica."},
{word:"CATION",category:"LIGACOES QUIMICAS",hint:"Íon que apresenta carga positiva."},
{word:"ANION",category:"LIGACOES QUIMICAS",hint:"Íon que apresenta carga negativa."},
{word:"MOLECULA",category:"LIGACOES QUIMICAS",hint:"Conjunto de átomos unidos por ligações químicas."},
{word:"ION",category:"LIGACOES QUIMICAS",hint:"Átomo ou grupo de átomos que possui carga elétrica."},
{word:"VALENCIA",category:"LIGACOES QUIMICAS",hint:"Relaciona-se à capacidade de combinação de um átomo."},

{word:"AGUA",category:"SUBSTANCIAS E MATERIAIS",hint:"Substância formada por hidrogênio e oxigênio."},
{word:"SAL",category:"SUBSTANCIAS E MATERIAIS",hint:"Nome popular do cloreto de sódio, usado para temperar alimentos."},
{word:"ACUCAR",category:"SUBSTANCIAS E MATERIAIS",hint:"Substância doce muito usada em alimentos e bebidas."},
{word:"GRAFITE",category:"SUBSTANCIAS E MATERIAIS",hint:"Material à base de carbono presente no interior do lápis."},
{word:"DIAMANTE",category:"SUBSTANCIAS E MATERIAIS",hint:"Material muito duro formado apenas por átomos de carbono."},
{word:"PLASTICO",category:"SUBSTANCIAS E MATERIAIS",hint:"Material presente em garrafas, embalagens e muitos objetos."},
{word:"VIDRO",category:"SUBSTANCIAS E MATERIAIS",hint:"Material transparente usado em janelas e copos."},
{word:"ALCOOL",category:"SUBSTANCIAS E MATERIAIS",hint:"Substância presente em produtos antissépticos."},
{word:"VINAGRE",category:"SUBSTANCIAS E MATERIAIS",hint:"Produto ácido usado como tempero em saladas."},
{word:"OXIDO",category:"SUBSTANCIAS E MATERIAIS",hint:"Composto formado por oxigênio e outro elemento químico."},

{word:"FERRUGEM",category:"QUIMICA DO COTIDIANO",hint:"Material que se forma quando o ferro sofre corrosão."},
{word:"SABAO",category:"QUIMICA DO COTIDIANO",hint:"Produto usado para limpeza e remoção de gorduras."},
{word:"DETERGENTE",category:"QUIMICA DO COTIDIANO",hint:"Produto de limpeza muito usado para lavar louças."},
{word:"BICARBONATO",category:"QUIMICA DO COTIDIANO",hint:"Pó usado em receitas e em algumas reações com vinagre."},
{word:"LIMAO",category:"QUIMICA DO COTIDIANO",hint:"Fruta cítrica que contém ácido cítrico."},
{word:"PILHA",category:"QUIMICA DO COTIDIANO",hint:"Dispositivo que transforma energia química em elétrica."},
{word:"BATERIA",category:"QUIMICA DO COTIDIANO",hint:"Armazena energia por meio de processos eletroquímicos."},
{word:"COMBUSTAO",category:"QUIMICA DO COTIDIANO",hint:"Reação química que ocorre na queima de um combustível."},
{word:"FOTOSSINTESE",category:"QUIMICA DO COTIDIANO",hint:"Processo em que plantas utilizam luz para produzir matéria orgânica."},
{word:"DIGESTAO",category:"QUIMICA DO COTIDIANO",hint:"Processo em que alimentos são transformados no organismo."},
{word:"PROTEINA",category:"QUIMICA DO COTIDIANO",hint:"Nutriente formado por aminoácidos."},
{word:"VITAMINA",category:"QUIMICA DO COTIDIANO",hint:"Substância necessária em pequenas quantidades para o organismo."},
{word:"ACIDO",category:"QUIMICA DO COTIDIANO",hint:"Tipo de substância que, em água, pode liberar íons H+."},
{word:"BASE",category:"QUIMICA DO COTIDIANO",hint:"Na definição de Arrhenius, libera íons OH- em água."},
{word:"PH",category:"QUIMICA DO COTIDIANO",hint:"Escala usada para indicar acidez ou basicidade."},
{word:"RECICLAGEM",category:"QUIMICA DO COTIDIANO",hint:"Processo que permite reaproveitar materiais descartados."}
];

const $ = id => document.getElementById(id);
const screens = ["setupScreen","gameScreen","feedbackScreen","switchScreen","resultScreen"];
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const MAX_ERRORS = 6;
const WORDS_PER_PLAYER = 10;
let players = [], currentPlayer = 0, words = [[],[]], wordIndex = 0;
let currentWord = null, guessed = [], mistakes = 0, hintUsed = false;
let wordScore = 10, wordFinished = false, advancing = false;

function showScreen(id){screens.forEach(screen => $(screen).classList.toggle("hidden",screen!==id));}
function shuffle(array){
  const result=[...array];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
  return result;
}
function startMatch(){
  const name1=$("name1").value.trim()||"Jogador 1";
  const name2=$("name2").value.trim()||"Jogador 2";
  players=[{name:name1,score:0},{name:name2,score:0}];
  currentPlayer=0;wordIndex=0;advancing=false;
  const selected=shuffle(BANK).slice(0,WORDS_PER_PLAYER*2);
  words[0]=selected.slice(0,WORDS_PER_PLAYER);words[1]=selected.slice(WORDS_PER_PLAYER);
  $("scoreName1").textContent=name1;$("scoreName2").textContent=name2;
  updateScores();startTurn();
}
function startTurn(){wordIndex=0;showScreen("gameScreen");loadWord();}
function loadWord(){
  currentWord=words[currentPlayer][wordIndex];guessed=[];mistakes=0;hintUsed=false;
  wordScore=10;wordFinished=false;advancing=false;
  $("hintBtn").disabled=false;$("hintBtn").style.opacity="1";
  $("turnLabel").textContent="VEZ DO JOGADOR "+(currentPlayer+1);
  $("currentName").textContent=players[currentPlayer].name;
  $("wordNumber").textContent=wordIndex+1;$("category").textContent=currentWord.category;
  $("hint").textContent=currentWord.hint;
  renderWord();renderKeyboard();renderHangman();updatePotential();updateScores();
}
function renderWord(){
  const box=$("wordSlots");box.innerHTML="";
  [...currentWord.word].forEach(letter=>{
    const span=document.createElement("span");span.className="slot";
    if(letter===" "){span.style.width="14px";span.style.borderBottom="0";}
    else if(guessed.includes(letter)){span.textContent=letter;span.classList.add("revealed");}
    box.appendChild(span);
  });
}
function renderKeyboard(){
  const box=$("keyboard");box.innerHTML="";
  alphabet.forEach(letter=>{
    const button=document.createElement("button");button.className="key";
    button.textContent=letter;button.type="button";
    if(guessed.includes(letter)){button.disabled=true;button.classList.add(currentWord.word.includes(letter)?"correct":"wrong");}
    button.addEventListener("click",()=>guess(letter));box.appendChild(button);
  });
}
function renderHangman(){
  ["head","body","armL","armR","legL","legR"].forEach((id,index)=>$(id).classList.toggle("show",mistakes>index));
  $("mistakesLabel").textContent=mistakes+" / "+MAX_ERRORS+" erros";
  [...$("lives").children].forEach((item,index)=>item.classList.toggle("lost",index<mistakes));
}
function updatePotential(){$("potentialPoints").textContent="VALENDO "+Math.max(0,wordScore)+" PONTOS";}
function isWordComplete(){return [...currentWord.word].every(letter=>letter===" "||guessed.includes(letter));}
function guess(letter){
  if(wordFinished||advancing||guessed.includes(letter))return;
  guessed.push(letter);
  if(!currentWord.word.includes(letter)){mistakes++;wordScore=Math.max(0,wordScore-1);}
  renderWord();renderKeyboard();renderHangman();updatePotential();
  if(isWordComplete())finishWord(true);else if(mistakes>=MAX_ERRORS)finishWord(false);
}
function useHint(){
  if(hintUsed||wordFinished||advancing)return;
  hintUsed=true;wordScore=Math.max(0,wordScore-2);
  $("hintBtn").disabled=true;$("hintBtn").style.opacity=".4";
  const hiddenLetter=[...currentWord.word].find(letter=>letter!==" "&&!guessed.includes(letter));
  if(hiddenLetter){guessed.push(hiddenLetter);$("hint").textContent="DICA EXTRA: uma letra revelada é "+hiddenLetter+". "+currentWord.hint;}
  renderWord();renderKeyboard();updatePotential();if(isWordComplete())finishWord(true);
}
function finishWord(won){
  if(wordFinished)return;wordFinished=true;
  const points=won?wordScore:0;players[currentPlayer].score+=points;updateScores();
  $("feedbackIcon").textContent=won?"✓":"✕";
  $("feedbackIcon").style.color=won?"var(--green)":"var(--red)";
  $("feedbackIcon").style.background=won?"#123a37":"#3a202d";
  $("feedbackEyebrow").textContent=won?"PALAVRA DESCOBERTA":"FIM DAS TENTATIVAS";
  $("feedbackTitle").textContent=won?"Muito bem!":"Continue estudando!";
  $("feedbackText").textContent=won?"Vocês descobriram "+currentWord.word+" e ganharam "+points+" pontos!":"A palavra era "+currentWord.word+". Na próxima rodada tem mais Química!";
  $("feedbackScore").textContent="+"+points+" PONTOS";
  $("continueBtn").textContent=wordIndex===WORDS_PER_PLAYER-1?(currentPlayer===0?"FINALIZAR SUA VEZ →":"VER RESULTADO FINAL →"):"PRÓXIMA PALAVRA →";
  showScreen("feedbackScreen");
}
function continueGame(){
  if(!wordFinished||advancing)return;advancing=true;wordIndex++;
  if(wordIndex<WORDS_PER_PLAYER){showScreen("gameScreen");loadWord();return;}
  if(currentPlayer===0){$("nextPlayerName").textContent=players[1].name;$("switchTitle").textContent="Troquem de lugar!";showScreen("switchScreen");return;}
  showResults();
}
function updateScores(){
  $("score1").textContent=players[0].score+" pts";$("score2").textContent=players[1].score+" pts";
  $("scoreCard1").classList.toggle("active",currentPlayer===0);$("scoreCard2").classList.toggle("active",currentPlayer===1);
}
function showResults(){
  const p1=players[0],p2=players[1];
  if(p1.score>p2.score){$("winnerTitle").textContent="Vitória de "+p1.name+"!";$("winnerText").textContent="Parabéns! Você venceu o desafio FORCA QUÍMICA.";}
  else if(p2.score>p1.score){$("winnerTitle").textContent="Vitória de "+p2.name+"!";$("winnerText").textContent="Parabéns! Você venceu o desafio FORCA QUÍMICA.";}
  else{$("winnerTitle").textContent="Empate!";$("winnerText").textContent="Os dois jogadores terminaram com a mesma pontuação!";}
  const ranking=[p1,p2].sort((a,b)=>b.score-a.score),box=$("finalScores");box.innerHTML="";
  ranking.forEach((player,index)=>{
    const card=document.createElement("div");card.className="final-card";
    if(p1.score!==p2.score&&index===0)card.classList.add("winner");
    const position=document.createElement("span");position.textContent=p1.score===p2.score?"JOGADOR":index===0?"🏆 VENCEDOR":"JOGADOR";
    const name=document.createElement("strong");name.textContent=player.name;
    const score=document.createElement("small");score.textContent=player.score+" PONTOS";
    card.append(position,name,score);box.appendChild(card);
  });
  showScreen("resultScreen");
}
function switchPlayer(){currentPlayer=1;startTurn();}
function playAgain(){startMatch();}
function resetSetup(){$("name1").value="";$("name2").value="";showScreen("setupScreen");}

$("startBtn").addEventListener("click",startMatch);
$("hintBtn").addEventListener("click",useHint);
$("continueBtn").addEventListener("click",continueGame);
$("switchBtn").addEventListener("click",switchPlayer);
$("playAgainBtn").addEventListener("click",playAgain);
$("resetBtn").addEventListener("click",resetSetup);
document.addEventListener("keydown",event=>{
  if(!$("gameScreen").classList.contains("hidden")){
    const letter=event.key.toUpperCase();if(/^[A-Z]$/.test(letter))guess(letter);
  }
});

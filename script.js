
// =========================
// ELEMENTOS
// =========================

const btnHistoria=document.getElementById("btnHistoria");
const btnRandom=document.getElementById("btnRandom");

const menu=document.getElementById("menu");
const juego=document.getElementById("juego");

const pregunta=document.getElementById("pregunta");
const opciones=document.querySelectorAll(".opcion");

const mensaje=document.getElementById("mensaje");

const vidasEl=document.getElementById("vidas");
const puntajeEl=document.getElementById("puntaje");

const tablaActual=document.getElementById("tablaActual");
const contador=document.getElementById("contadorPregunta");
const progreso=document.getElementById("progreso");

const dialogo=document.getElementById("dialogo");

const final=document.getElementById("pantallaFinal");
const textoFinal=document.getElementById("textoFinal");
const reiniciar=document.getElementById("reiniciar");

// =========================
// ESTADO
// =========================

let modo="";
let tabla=1;
let mult=1;
let puntaje=0;
let vidas=3;
let bloqueado=false;

// =========================
// VOZ
// =========================

function hablar(texto){
if(!('speechSynthesis'in window))return;
speechSynthesis.cancel();
let u=new SpeechSynthesisUtterance(texto);
u.lang="es-ES";
speechSynthesis.speak(u);
}

// =========================
// SONIDOS
// =========================

let audioOk=new Audio("https://actions.google.com/sounds/v1/cartoon/pop.ogg");
let audioBad=new Audio("https://actions.google.com/sounds/v1/cartoon/boing.ogg");

// =========================
// UTILIDADES
// =========================

function random(min,max){
return Math.floor(Math.random()*(max-min+1))+min;
}

function frase(arr){
return arr[Math.floor(Math.random()*arr.length)];
}

const bien=["¡Muy bien!","¡Excelente!","¡Genial!"];
const mal=["¡Sigue intentando!","¡Tú puedes!","¡No te rindas!"];

// =========================
// HISTORIA
// =========================

btnHistoria.onclick=()=>{

modo="historia";

menu.style.display="none";
juego.style.display="block";
final.style.display="none";

tabla=1;
mult=1;
puntaje=0;
vidas=0;

actualizar();
generar();

};

// =========================
// RANDOM
// =========================

btnRandom.onclick=()=>{

modo="random";

menu.style.display="none";
juego.style.display="block";
final.style.display="none";

tabla=random(1,6);
mult=random(1,10);

puntaje=0;
vidas=3;

actualizar();
generar();

};

// =========================
// GENERAR
// =========================

function generar(){

bloqueado=false;

let correcta=tabla*mult;

pregunta.textContent=`${tabla} × ${mult} = ?`;

let set=new Set();
set.add(correcta);

while(set.size<4){
set.add(random(1,60));
}

let arr=[...set].sort(()=>Math.random()-0.5);

opciones.forEach((b,i)=>{

b.classList.remove("correcta","incorrecta");

b.textContent=arr[i];

b.onclick=()=>responder(arr[i],correcta,b);

});

}

// =========================
// RESPONDER (FIX FINAL)
// =========================

function responder(val,correcta,btn){

if(bloqueado)return;
bloqueado=true;

let ok=val===correcta;

if(ok){

puntaje+=10;

mensaje.textContent=frase(bien);
dialogo.textContent=frase(bien);

audioOk.play();
hablar(frase(bien));

btn.classList.add("correcta");

setTimeout(siguiente,1000);

}else{

mensaje.textContent=frase(mal);
dialogo.textContent=frase(mal);

audioBad.play();
hablar(frase(mal));

btn.classList.add("incorrecta");

// 🎲 RANDOM: pierde vida y avanza
if(modo==="random"){
vidas--;
actualizarVidas();
setTimeout(siguiente,1000);
}

// 📚 HISTORIA: NO AVANZA hasta acertar
if(modo==="historia"){
bloqueado=false;
}

}
}

// =========================
// SIGUIENTE
// =========================

function siguiente(){

mult++;

if(mult>10){
mult=1;
tabla++;
}

if(modo==="random"&&vidas<=0){
finalizar("Perdiste 💀");
return;
}

if(tabla>6){
finalizar("¡Ganaste 🎉");
return;
}

actualizar();
generar();

}

// =========================
// UI
// =========================

function actualizar(){

tablaActual.textContent=`Tabla ${tabla}`;
contador.textContent=`Pregunta ${mult} de 10`;
puntajeEl.textContent=`⭐ ${puntaje}`;
progreso.style.width=(mult/10)*100+"%";
vidasEl.textContent="❤️".repeat(vidas);

}

function actualizarVidas(){
vidasEl.textContent="❤️".repeat(vidas);
}

// =========================
// FINAL
// =========================

function finalizar(texto){

juego.style.display="none";
final.style.display="block";

textoFinal.textContent=texto+" ⭐ "+puntaje;

}

// =========================
// REINICIAR
// =========================

reiniciar.onclick=()=>{

menu.style.display="flex";
juego.style.display="none";
final.style.display="none";

};
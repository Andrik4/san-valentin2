const textos = [
"Desde la primera vez que te vi sentí una conexión muy hermosa en esa cocina...",
"No sé si amo más lo bellos y hermosos que son tus ojos...",
"O lo sensible que eres y la forma tan dulce en que sientes todo...",
"Me encanta cada vez que te ríes...",
"Y cada vez que me tratas con ese cariño tan tuyo...",
"En cada momento solo puedo mirarte con ojos llenos de amor...",
"Aunque muchas veces no te sientas bien...",
"Yo siempre te apoyaré, mi niña hermosa...",
"Te amo mucho, me encantas mi ñeñe...",
"Feliz día del amor de parte de Andrik❤️"
];


let i=0;
const petalos=document.querySelectorAll(".petalo");
const texto=document.getElementById("texto");
const corazon = document.getElementById("corazon");

function quitarPetalo(){

if(i < petalos.length){

let p = petalos[i];

petalos.forEach((pet,index)=>{
if(index!==i){
pet.style.transform=`rotate(${index*35}deg) scale(.9)`;
}
});

p.style.transform+=` translateY(600px) rotate(${Math.random()*500}deg)`;
p.style.opacity=0;
}

if(i < textos.length){
texto.innerHTML = textos[i];
}

i++;

/* Mostrar corazón al final */
if(i >= petalos.length){
corazon.classList.remove("oculto");
corazon.classList.add("mostrar");
}
}

/* Botón No huye */
function moverNo(){
let btn=document.getElementById("noBtn");
let x=(Math.random()*200)-100;
let y=(Math.random()*100)-50;
btn.style.transform=`translate(${x}px,${y}px)`;
}

/* Respuesta Sí */
function respuestaSi(){
document.getElementById("pregunta").innerHTML="TE AMO ❤️";
document.querySelector(".botones").style.display="none";
}

/* 🌧 Generar corazones de fondo */
const lluvia = document.querySelector(".lluvia");

function crearCorazon(){
const corazon = document.createElement("div");
corazon.classList.add("corazon-fondo");
corazon.innerHTML = "❤";

corazon.style.left = Math.random() * 100 + "vw";
corazon.style.fontSize = (Math.random() * 20 + 10) + "px";
corazon.style.animationDuration = (Math.random() * 5 + 5) + "s";

lluvia.appendChild(corazon);

setTimeout(() => {
corazon.remove();
}, 10000);
}

setInterval(crearCorazon, 300);



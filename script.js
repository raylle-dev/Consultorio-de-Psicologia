function abrirWhats(){
window.open("https://wa.me/5500000000000","_blank");
}

document.getElementById("formContato").addEventListener("submit",function(e){
e.preventDefault();
alert("Mensagem enviada com sucesso!");
});

/* ANIMAÇÃO AO ROLAR */

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", function(){
reveals.forEach(reveal => {
const windowHeight = window.innerHeight;
const revealTop = reveal.getBoundingClientRect().top;
const revealPoint = 100;

if(revealTop < windowHeight - revealPoint){
reveal.classList.add("active");
}
});
});
let nombre = 0;

const texteChiffre = document.getElementById("chiffre");
const monBouton = document.getElementById("bouton");

monBouton.addEventListener("click",function(){
    nombre++
    texteChiffre.textContent = nombre
    
})



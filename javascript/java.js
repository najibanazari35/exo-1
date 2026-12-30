let nombre = 0;

const texteChiffre = document.getElementById("chiffre");
const monBouton = document.getElementById("bouton");
const img = document.querySelector("#image")

monBouton.addEventListener("click",function(){
    nombre++
    texteChiffre.textContent = nombre;

    if(nombre >= 10 && nombre <= 15){
        texteChiffre.style.color = "blueviolet";
    }else if (nombre >= 16 && nombre <= 19 ){
        texteChiffre.style.color = "red";
    }else if (nombre === 20){
        console.log("ok")
        img.classList.remove("image");
    }else if(nombre > 5){
        texteChiffre.style.color = "blue";
    }

    
})




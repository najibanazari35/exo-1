

const burger = document.querySelector(".burger");
const list = document.querySelector(".list");
const fermer = document.querySelector("#fermer")


burger.addEventListener("click",function(){
    list.classList.toggle("actif");
    fermer.classList.toggle("actif");
   
})

fermer.addEventListener("click",function(){
    list.classList.remove("actif");
      fermer.classList.remove("actif");
    
})







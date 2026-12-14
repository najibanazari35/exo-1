
const boutonDroite = document.getElementById("bouton-droite");
const boutonGauche = document.getElementById("bouton-gauche");
const ballon = document.getElementById("ballon");

boutonDroite.addEventListener("click", function() {
    ballon.classList.remove("pos-centre", "pos-gauche");
    ballon.classList.add("pos-droite");
});

boutonGauche.addEventListener("click", function() {
    ballon.classList.remove("pos-centre", "pos-droite");
    ballon.classList.add("pos-gauche");
});

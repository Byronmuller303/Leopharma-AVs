$(document).ready(function(){
    //Menu----------------
    let home     = document.getElementById("home");
    let pacient = document.getElementById("pacient");
    let tra_acn = document.getElementById("tra_acn");
    let eficaci = document.getElementById("eficaci");
    let hiperpi = document.getElementById("hiperpi");
    let man_rec = document.getElementById("man_rec");
    let rosacea = document.getElementById("rosacea");
    let benefic = document.getElementById("benefic");
    let referen = document.getElementById("referen");

    /* BOTÓN PARA PORTAFOLIO */
    let portf  = document.getElementById("botonP");

    //INICIO Menu-----------------------------
    home.addEventListener("click", function() {
        window.location.href = "../AV_FI01";
    });
    
    pacient.addEventListener("click", function() {
        window.location.href = "../AV_FI01MP";
    });
    
    tra_acn.addEventListener("click", function() {
        window.location.href = "../AV_FI05";
    });

    eficaci.addEventListener("click", function() {
        window.location.href = "../AV_FI11";
    });
    
    hiperpi.addEventListener("click", function() {
        window.location.href = "../AV_FI12";
    });

    man_rec.addEventListener("click", function() {
        window.location.href = "../AV_FI13";
    });
    
    rosacea.addEventListener("click", function() {
        window.location.href = "../AV_FI16";
    });

    benefic.addEventListener("click", function(event) {
        window.location.href = "../AV_FI18";
    });

    referen.addEventListener("click", function(event) {
        window.location.href = "../AV_FI20";
    });

    portf.addEventListener("click", function(event) {
        window.location.href = "../AV_FI19";
    });

    //FIN Menu-----------------------------

    // PARA SELECCIÓN
    document.getElementById("anim1").addEventListener("click", function () {

        const anim3 = document.getElementById("anim3");
        const anim4 = document.getElementById("anim4");
        const anim5 = document.getElementById("anim5");
        anim3.style.display = "block";
        anim4.style.display = "block";
        anim5.style.display = "block";
        setTimeout(() => {
            anim3.classList.add("visible");
            anim4.classList.add("visible");
            anim5.classList.add("visible");
        }, 10);
    });
    document.getElementById("anim6").addEventListener("click", function () {

        const anim8 = document.getElementById("anim8");
        const anim9 = document.getElementById("anim9");
        const anim10 = document.getElementById("anim10");
        const anim11 = document.getElementById("anim11");
        anim8.style.display = "block";
        anim9.style.display = "block";
        anim10.style.display = "block";
        anim11.style.display = "block";
        setTimeout(() => {
            anim8.classList.add("visible");
            anim9.classList.add("visible");
            anim10.classList.add("visible");
            anim11.classList.add("visible");
        }, 10);
    });
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 window.location.href = '../AV_FI15';
             }else if (direction == 'right') { // retrocede
                 window.location.href = '../AV_FI13';
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
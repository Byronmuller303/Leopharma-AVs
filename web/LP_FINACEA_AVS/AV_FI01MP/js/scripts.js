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

    let per1  = document.getElementById("per1");
    let per2  = document.getElementById("per2");
    let per3  = document.getElementById("per3");

    //INICIO Menu-----------------------------
    home.addEventListener("click", function() {
        window.location.href = "../AV_FI01";
    });
    
    pacient.addEventListener("click", function() {
        window.location.href = "../AV_FI01MP";
    });
    per1.addEventListener("click", function() {
        window.location.href = "../AV_FI02";
    });
    per2.addEventListener("click", function() {
        window.location.href = "../AV_FI03";
    });
    per3.addEventListener("click", function() {
        window.location.href = "../AV_FI04";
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
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 window.location.href = '../AV_FI02';
             }else if (direction == 'right') { // retrocede
                 window.location.href = '../AV_FI01';
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
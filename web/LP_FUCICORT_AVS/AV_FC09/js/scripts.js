$(document).ready(function(){
    //Menu----------------
    let home     = document.getElementById("home");
    let cascli = document.getElementById("cascli");
    let afecta = document.getElementById("afecta");
    let cirvic = document.getElementById("cirvic");
    let saureu = document.getElementById("saureu");
    let eficac = document.getElementById("eficac");
    let vencli = document.getElementById("vencli");
    let fucico = document.getElementById("fucico");
    let refere = document.getElementById("refere");

    /* BOTÓN PARA PORTAFOLIO */
    let portf  = document.getElementById("botonP");

    //INICIO Menu-----------------------------
    home.addEventListener("click", function() {
        window.location.href = "../AV_FC01";
    });
    
    cascli.addEventListener("click", function() {
        window.location.href = "../AV_FC02";
    });
    
    afecta.addEventListener("click", function() {
        window.location.href = "../AV_FC03";
    });

    cirvic.addEventListener("click", function() {
        window.location.href = "../AV_FC04";
    });
    
    saureu.addEventListener("click", function() {
        window.location.href = "../AV_FC05";
    });

    eficac.addEventListener("click", function() {
        window.location.href = "../AV_FC06";
    });
    
    vencli.addEventListener("click", function() {
        window.location.href = "../AV_FC07";
    });

    fucico.addEventListener("click", function(event) {
        window.location.href = "../AV_FC09";
    });

    refere.addEventListener("click", function(event) {
        window.location.href = "../AV_FC11";
    });

    portf.addEventListener("click", function(event) {
        window.location.href = "../AV_FC10";
    });

    //FIN Menu-----------------------------
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 window.location.href = '../AV_FC10';
             }else if (direction == 'right') { // retrocede
                 window.location.href = '../AV_FC08';
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
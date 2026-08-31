$(document).ready(function(){
    //Menu----------------
    let home     = document.getElementById("home");
    let perfiles = document.getElementById("perfiles");
    let vent_cli = document.getElementById("vent_cli");
    let moa      = document.getElementById("moa");
    let eficacia = document.getElementById("eficacia");
    let pot_seg  = document.getElementById("pot_seg");
    let men_cla  = document.getElementById("men_cla");
    let referen  = document.getElementById("referen");
    /* BOTÓN PARA PORTAFOLIO */
    let portf  = document.getElementById("botonP");

    //INICIO Menu-----------------------------
    home.addEventListener("click", function() {
        window.location.href = "../AV_AD01";
    });
    
    perfiles.addEventListener("click", function() {
        window.location.href = "../AV_AD02";
    });
    /*
    vent_cli.addEventListener("click", function() {
        window.location.href = "../AV_AD03";
    });
    */
    moa.addEventListener("click", function() {
        window.location.href = "../AV_AD04";
    });
    
    eficacia.addEventListener("click", function() {
        window.location.href = "../AV_AD05";
    });

    pot_seg.addEventListener("click", function() {
        window.location.href = "../AV_AD06";
    });
    
    men_cla.addEventListener("click", function() {
        window.location.href = "../AV_AD07";
    });

    referen.addEventListener("click", function(event) {
        window.location.href = "../AV_AD09";
    });

    portf.addEventListener("click", function(event) {
        window.location.href = "../AV_AD08";
    });
    //FIN Menu-----------------------------
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 window.location.href = '../AV_AD04';
             }else if (direction == 'right') { // retrocede
                 window.location.href = '../AV_AD02';
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
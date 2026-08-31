$(document).ready(function(){
    //Menu----------------
    let home     = document.getElementById("home");
    let perfiles = document.getElementById("perfiles");
    let circulov = document.getElementById("circulov");
    let eficacia = document.getElementById("eficacia");
    let fucidinh = document.getElementById("fucidinh");
    let cierre   = document.getElementById("cierre");
    let fucicort = document.getElementById("fucicort");
    let informac = document.getElementById("informac");

    //Botones-------------
    let regina   = document.getElementById("btn_anim2");
    let luisan   = document.getElementById("btn_anim4");
    /* BOTÓN PARA PORTAFOLIO */
    let portf  = document.getElementById("botonP");

    //INICIO Menu-----------------------------
    home.addEventListener("click", function() {
        window.location.href = "../AV_FU01";
    });
    /*
    perfiles.addEventListener("click", function() {
        window.location.href = "../AV_FU02";
    });
    */
    circulov.addEventListener("click", function() {
        window.location.href = "../AV_FU05";
    });

    eficacia.addEventListener("click", function() {
        window.location.href = "../AV_FU06";
    });
    
    fucidinh.addEventListener("click", function() {
        window.location.href = "../AV_FU07";
    });

    cierre.addEventListener("click", function() {
        window.location.href = "../AV_FU08";
    });
    
    fucicort.addEventListener("click", function() {
        window.location.href = "../AV_FU09";
    });

    informac.addEventListener("click", function(event) {
        window.location.href = "../AV_FU11";
    });

    portf.addEventListener("click", function(event) {
        window.location.href = "../AV_FU10";
    });

    //FIN Menu-----------------------------

    //INICIO Botones-----------------------

    regina.addEventListener("click", function(event) {
        window.location.href = "../AV_FU03";
    });

    luisan.addEventListener("click", function(event) {
        window.location.href = "../AV_FU04";
    });

    //FIN Botones---------------------------
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 window.location.href = '../AV_FU03';
             }else if (direction == 'right') { // retrocede
                 window.location.href = '../AV_FU01';
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
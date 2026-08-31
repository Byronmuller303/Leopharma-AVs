$(document).ready(function(){
    //Menu----------------
    let home     = document.getElementById("home");
    let cascli = document.getElementById("cascli");
    let indica = document.getElementById("indica");
    let estruc = document.getElementById("estruc");
    let vencli = document.getElementById("vencli");
    let presen = document.getElementById("presen");
    let piedia = document.getElementById("piedia");
    let fucidi = document.getElementById("fucidi");
    let refere = document.getElementById("refere");

    /* BOTÓN PARA PORTAFOLIO */
    let portf  = document.getElementById("botonP");

    /* OTROS BOTONES */
    let eduard  = document.getElementById("anim3");
    let diabet  = document.getElementById("anim4");

    //INICIO Menu-----------------------------
    home.addEventListener("click", function() {
        window.location.href = "../AV_FD01";
    });
    
    cascli.addEventListener("click", function() {
        window.location.href = "../AV_FD02";
    });
    
    indica.addEventListener("click", function() {
        window.location.href = "../AV_FD04";
    });

    estruc.addEventListener("click", function() {
        window.location.href = "../AV_FD05";
    });
    
    vencli.addEventListener("click", function() {
        window.location.href = "../AV_FD06";
    });

    presen.addEventListener("click", function() {
        window.location.href = "../AV_FD08";
    });
    
    piedia.addEventListener("click", function() {
        window.location.href = "../AV_FD09";
    });

    fucidi.addEventListener("click", function(event) {
        window.location.href = "../AV_FD10";
    });

    refere.addEventListener("click", function(event) {
        window.location.href = "../AV_FD12";
    });

    portf.addEventListener("click", function(event) {
        window.location.href = "../AV_FD11";
    });
    //FIN Menu-----------------------------

    eduard.addEventListener("click", function(event) {
        window.location.href = "../AV_FD03";
    });

    diabet.addEventListener("click", function() {
        window.location.href = "../AV_FD09";
    });
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 window.location.href = '../AV_FD03';
             }else if (direction == 'right') { // retrocede
                 window.location.href = '../AV_FD01';
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
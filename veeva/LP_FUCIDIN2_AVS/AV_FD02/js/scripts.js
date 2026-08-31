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
        // window.location.href = "../AV_FD01";
        document.location.href = "veeva:gotoSlide(AV_FD01.zip)";
    });
    
    cascli.addEventListener("click", function() {
        // window.location.href = "../AV_FD02";
        document.location.href = "veeva:gotoSlide(AV_FD02.zip)";
    });
    
    indica.addEventListener("click", function() {
        // window.location.href = "../AV_FD04";
        document.location.href = "veeva:gotoSlide(AV_FD04.zip)";
    });

    estruc.addEventListener("click", function() {
        // window.location.href = "../AV_FD05";
        document.location.href = "veeva:gotoSlide(AV_FD05.zip)";
    });
    
    vencli.addEventListener("click", function() {
        // window.location.href = "../AV_FD06";
        document.location.href = "veeva:gotoSlide(AV_FD06.zip)";
    });

    presen.addEventListener("click", function() {
        // window.location.href = "../AV_FD08";
        document.location.href = "veeva:gotoSlide(AV_FD08.zip)";
    });
    
    piedia.addEventListener("click", function() {
        // window.location.href = "../AV_FD09";
        document.location.href = "veeva:gotoSlide(AV_FD09.zip)";
    });

    fucidi.addEventListener("click", function(event) {
        // window.location.href = "../AV_FD10";
        document.location.href = "veeva:gotoSlide(AV_FD10.zip)";
    });

    refere.addEventListener("click", function(event) {
        // window.location.href = "../AV_FD12";
        document.location.href = "veeva:gotoSlide(AV_FD12.zip)";
    });

    portf.addEventListener("click", function(event) {
        // window.location.href = "../AV_FD11";
        document.location.href = "veeva:gotoSlide(AV_FD11.zip)";
    });
    //FIN Menu-----------------------------

    eduard.addEventListener("click", function(event) {
        // window.location.href = "../AV_FD03";
        document.location.href = "veeva:gotoSlide(AV_FD03.zip)";
    });

    diabet.addEventListener("click", function() {
        // window.location.href = "../AV_FD09";
        document.location.href = "veeva:gotoSlide(AV_FD09.zip)";
    });
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                //  window.location.href = '../AV_FD03';
                document.location.href = "veeva:gotoSlide(AV_FD03.zip)";
             }else if (direction == 'right') { // retrocede
                //  window.location.href = '../AV_FD01';
                document.location.href = "veeva:gotoSlide(AV_FD01.zip)";
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
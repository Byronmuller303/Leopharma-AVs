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
    /* BOTÓN PARA PORTAFOLIO */
    let portf  = document.getElementById("botonP");

    //INICIO Menu-----------------------------
    home.addEventListener("click", function() {
        //window.location.href = "../AV_FU01";
        document.location.href = "veeva:gotoSlide(AV_FU01.zip)";
    });
    
    perfiles.addEventListener("click", function() {
        //window.location.href = "../AV_FU02";
        document.location.href = "veeva:gotoSlide(AV_FU02.zip)";
    });
    
    circulov.addEventListener("click", function() {
        //window.location.href = "../AV_FU05";
        document.location.href = "veeva:gotoSlide(AV_FU05.zip)";
    });
    /*
    eficacia.addEventListener("click", function() {
        window.location.href = "../AV_FU06";
    });
    */
    fucidinh.addEventListener("click", function() {
        //window.location.href = "../AV_FU07";
        document.location.href = "veeva:gotoSlide(AV_FU07.zip)";
    });

    cierre.addEventListener("click", function() {
        //window.location.href = "../AV_FU08";
        document.location.href = "veeva:gotoSlide(AV_FU08.zip)";
    });
    
    fucicort.addEventListener("click", function() {
        //window.location.href = "../AV_FU09";
        document.location.href = "veeva:gotoSlide(AV_FU09.zip)";
    });

    informac.addEventListener("click", function(event) {
        //window.location.href = "../AV_FU11";
        document.location.href = "veeva:gotoSlide(AV_FU11.zip)";
    });
    
    portf.addEventListener("click", function(event) {
        //window.location.href = "../AV_FU10";
        document.location.href = "veeva:gotoSlide(AV_FU10.zip)";
    });

    //FIN Menu-----------------------------
});

function hacerZoom() {
    document.getElementById('anim7').classList.add('zoom-activo');
}

function quitarZoom() {
    document.getElementById('anim7').classList.remove('zoom-activo');
}


$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 //window.location.href = '../AV_FU07';
                 document.location.href = "veeva:gotoSlide(AV_FU07.zip)";
             }else if (direction == 'right') { // retrocede
                //window.location.href = '../AV_FU05';
                document.location.href = "veeva:gotoSlide(AV_FU05.zip)";
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
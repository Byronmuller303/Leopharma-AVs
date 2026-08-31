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
        //window.location.href = "../AV_AD01";
        document.location.href = "veeva:gotoSlide(AV_AD01.zip)";
    });
    
    perfiles.addEventListener("click", function() {
        //window.location.href = "../AV_AD02";
        document.location.href = "veeva:gotoSlide(AV_AD02.zip)";
    });
    
    vent_cli.addEventListener("click", function() {
        //window.location.href = "../AV_AD03";
        document.location.href = "veeva:gotoSlide(AV_AD03.zip)";
    });
    /*
    moa.addEventListener("click", function() {
        window.location.href = "../AV_AD04";
    });
    */
    eficacia.addEventListener("click", function() {
        //window.location.href = "../AV_AD05";
        document.location.href = "veeva:gotoSlide(AV_AD05.zip)";
    });

    pot_seg.addEventListener("click", function() {
        //window.location.href = "../AV_AD06";
        document.location.href = "veeva:gotoSlide(AV_AD06.zip)";
    });
    
    men_cla.addEventListener("click", function() {
        //window.location.href = "../AV_AD07";
        document.location.href = "veeva:gotoSlide(AV_AD07.zip)";
    });

    referen.addEventListener("click", function(event) {
        //window.location.href = "../AV_AD09";
        document.location.href = "veeva:gotoSlide(AV_AD09.zip)";
    });

    portf.addEventListener("click", function(event) {
        //window.location.href = "../AV_AD08";
        document.location.href = "veeva:gotoSlide(AV_AD08.zip)";
    });

    //FIN Menu-----------------------------

    $('#anim3_3').on('click', function() {
        $('#anim3_2').css('opacity', '1');
    });

    $('#anim5_3').on('click', function() {
        $('#anim5_2').css('opacity', '1');
    });

    $('#anim7_3').on('click', function() {
        $('#anim7_2').css('opacity', '1');
    });

    $('#anim9_3').on('click', function() {
        $('#anim9_2').css('opacity', '1');
    });
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 //window.location.href = '../AV_AD05';
                 document.location.href = "veeva:gotoSlide(AV_AD05.zip)";
             }else if (direction == 'right') { // retrocede
                 //window.location.href = '../AV_AD03';
                 document.location.href = "veeva:gotoSlide(AV_AD03.zip)";
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
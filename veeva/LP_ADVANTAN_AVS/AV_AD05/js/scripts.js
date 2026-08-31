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

    moa.addEventListener("click", function() {
        //window.location.href = "../AV_AD04";
        document.location.href = "veeva:gotoSlide(AV_AD04.zip)";
    });
    /*
    eficacia.addEventListener("click", function() {
        window.location.href = "../AV_AD05";
    });
    */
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

    // Popup -----------------------------
    // CAMBIAR EL anim4 por el div que tenga el botón al pop-up
   let est_mul = document.querySelector(".est_mul");
   let efi_ant = document.querySelector(".efi_ant");
   let popup1 = document.querySelector(".popup-container1");
   let popup2 = document.querySelector(".popup-container2");
   let btn_close_popu1 = document.querySelector(".btn-close-popup1");
   let btn_close_popup2 = document.querySelector(".btn-close-popup2");

   est_mul.addEventListener("click", () => {
       popup1.style.display = 'block';
       popup1.classList.add('pop-up_01', 'animate__zoomIn');
   });

   efi_ant.addEventListener("click", () => {
    popup2.style.display = 'block';
    popup2.classList.add('pop-up_02', 'animate__zoomIn');
   });

   btn_close_popu1.addEventListener("click", () => {
       popup1.classList.remove('animate__zoomIn');
       popup1.classList.add('animate__zoomOut');
       setTimeout(() => {
           popup1.style.display = 'none';
           popup1.className = 'popup-container1 animate__animated';
       }, 400);
   });
   btn_close_popup2.addEventListener("click", () => {
    popup2.classList.remove('animate__zoomIn');
    popup2.classList.add('animate__zoomOut');
    setTimeout(() => {
        popup2.style.display = 'none';
        popup2.className = 'popup-container2 animate__animated';
    }, 400);
});
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 //window.location.href = '../AV_AD06';
                 document.location.href = "veeva:gotoSlide(AV_AD06.zip)";
             }else if (direction == 'right') { // retrocede
                 //window.location.href = '../AV_AD04';
                 document.location.href = "veeva:gotoSlide(AV_AD04.zip)";
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
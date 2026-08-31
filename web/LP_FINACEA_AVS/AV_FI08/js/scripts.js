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

    // PARA SELECCIÓN
    document.getElementById("anim3p").addEventListener("click", function () {

        const anim4p = document.getElementById("anim4p");
        anim4p.style.display = "block";
        setTimeout(() => {
            anim4p.classList.add("visible");
        }, 10);
    });
    document.getElementById("anim5p").addEventListener("click", function () {

        const anim6p = document.getElementById("anim6p");
        anim6p.style.display = "block";
        setTimeout(() => {
            anim6p.classList.add("visible");
        }, 10);
    });
    document.getElementById("anim7p").addEventListener("click", function () {

        const anim8p = document.getElementById("anim8p");
        anim8p.style.display = "block";
        setTimeout(() => {
            anim8p.classList.add("visible");
        }, 10);
    });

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

    // Popup -----------------------------
   let anim4 = document.querySelector("#anim4");
   // let anim7 = document.querySelector("#anim7");
   let popup = document.querySelector(".popup-container");
   let btn_close_popup = document.querySelector(".btn-close-popup");

   anim4.addEventListener("click", () => {
       popup.style.display = 'block';
       popup.classList.add('pop-up_01', 'animate__zoomIn');
   });
   /*
   anim7.addEventListener("click", () => {
       popup.style.display = 'block';
       popup.classList.add('pop-up_02', 'animate__zoomIn');
   });
    */
   btn_close_popup.addEventListener("click", () => {
       popup.classList.remove('animate__zoomIn');
       popup.classList.add('animate__zoomOut');

       setTimeout(() => {
           popup.style.display = 'none';
           popup.className = 'popup-container animate__animated';
       }, 400);
   });
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 window.location.href = '../AV_FI09';
             }else if (direction == 'right') { // retrocede
                 window.location.href = '../AV_FI07';
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
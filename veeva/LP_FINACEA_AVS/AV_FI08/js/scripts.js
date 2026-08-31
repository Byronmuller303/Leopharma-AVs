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
        // window.location.href = "../AV_FI01";
        document.location.href = "veeva:gotoSlide(AV_FI01.zip)";
    });
    
    pacient.addEventListener("click", function() {
        // window.location.href = "../AV_FI01MP";
        document.location.href = "veeva:gotoSlide(AV_FI01MP.zip)";
    });
    
    tra_acn.addEventListener("click", function() {
        // window.location.href = "../AV_FI05";
        document.location.href = "veeva:gotoSlide(AV_FI05.zip)";
    });

    eficaci.addEventListener("click", function() {
        // window.location.href = "../AV_FI11";
        document.location.href = "veeva:gotoSlide(AV_FI11.zip)";
    });
    
    hiperpi.addEventListener("click", function() {
        // window.location.href = "../AV_FI12";
        document.location.href = "veeva:gotoSlide(AV_FI12.zip)";
    });

    man_rec.addEventListener("click", function() {
        // window.location.href = "../AV_FI13";
        document.location.href = "veeva:gotoSlide(AV_FI13.zip)";
    });
    
    rosacea.addEventListener("click", function() {
        // window.location.href = "../AV_FI16";
        document.location.href = "veeva:gotoSlide(AV_FI16.zip)";
    });

    benefic.addEventListener("click", function(event) {
        // window.location.href = "../AV_FI18";
        document.location.href = "veeva:gotoSlide(AV_FI18.zip)";
    });

    referen.addEventListener("click", function(event) {
        // window.location.href = "../AV_FI20";
        document.location.href = "veeva:gotoSlide(AV_FI20.zip)";
    });

    portf.addEventListener("click", function(event) {
        // window.location.href = "../AV_FI19";
        document.location.href = "veeva:gotoSlide(AV_FI19.zip)";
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
                //  window.location.href = '../AV_FI09';
                document.location.href = "veeva:gotoSlide(AV_FI09.zip)";
             }else if (direction == 'right') { // retrocede
                //  window.location.href = '../AV_FI07';
                document.location.href = "veeva:gotoSlide(AV_FI07.zip)";
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
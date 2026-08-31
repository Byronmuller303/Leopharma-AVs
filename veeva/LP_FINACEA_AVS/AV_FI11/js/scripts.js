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
    let boton1 = document.querySelector("#boton1");
    let boton2 = document.querySelector("#boton2");
    let popup1 = document.querySelector(".popup-container1");
    let popup2 = document.querySelector(".popup-container2");
    let btn_close_popu1 = document.querySelector(".btn-close-popup1");
    let btn_close_popup2 = document.querySelector(".btn-close-popup2");

    boton1.addEventListener("click", () => {
        popup1.style.display = 'block';
        popup1.classList.add('pop-up_01', 'animate__zoomIn');
    });

    boton2.addEventListener("click", () => {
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
                //  window.location.href = '../AV_FI12';
                document.location.href = "veeva:gotoSlide(AV_FI12.zip)";
             }else if (direction == 'right') { // retrocede
                //  window.location.href = '../AV_FI10';
                document.location.href = "veeva:gotoSlide(AV_FI10.zip)";
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
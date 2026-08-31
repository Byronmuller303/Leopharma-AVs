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
        window.location.href = "../AV_FU01";
    });
    
    perfiles.addEventListener("click", function() {
        window.location.href = "../AV_FU02";
    });
    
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

   // Popup -----------------------------
   let anim4 = document.querySelector(".anim4");
   let popup = document.querySelector(".popup-container");
   let btn_close_popup = document.querySelector(".btn-close-popup");
   let btn_medic_popup = document.querySelector(".btn-medic-popup");

   anim4.addEventListener("click", () => {
       popup.style.display = 'block';
       popup.classList.add('pop-up_01', 'animate__zoomIn');

       setTimeout(() => {
            const info = document.getElementById("info_medic");
            info.classList.add("visible");
        }, 700);
   });

   btn_close_popup.addEventListener("click", () => {
       popup.classList.remove('animate__zoomIn');
       popup.classList.add('animate__zoomOut');

       const info = document.getElementById("info_medic");
       info.classList.remove("visible");

       setTimeout(() => {
           popup.style.display = 'none';
           popup.className = 'popup-container animate__animated';
       }, 400);
   });
   btn_medic_popup.addEventListener("click", () => {
        popup.classList.remove('animate__zoomIn');
       popup.classList.add('animate__zoomOut');
        window.location.href = "../AV_FU07";
    });
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 window.location.href = '../AV_FU04';
             }else if (direction == 'right') { // retrocede
                window.location.href = '../AV_FU02';
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
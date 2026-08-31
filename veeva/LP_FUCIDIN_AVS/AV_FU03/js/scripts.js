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

    eficacia.addEventListener("click", function() {
        //window.location.href = "../AV_FU06";
        document.location.href = "veeva:gotoSlide(AV_FU06.zip)";
    });
    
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
        //window.location.href = "../AV_FU07";
        document.location.href = "veeva:gotoSlide(AV_FU07.zip)";
    });
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 //window.location.href = '../AV_FU04';
                 document.location.href = "veeva:gotoSlide(AV_FU04.zip)";
             }else if (direction == 'right') { // retrocede
                //window.location.href = '../AV_FU02';
                document.location.href = "veeva:gotoSlide(AV_FU02.zip)";
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
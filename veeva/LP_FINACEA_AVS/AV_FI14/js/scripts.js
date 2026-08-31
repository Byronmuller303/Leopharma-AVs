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

    // PARA SELECCIÓN
    document.getElementById("anim1").addEventListener("click", function () {

        const anim3 = document.getElementById("anim3");
        const anim4 = document.getElementById("anim4");
        const anim5 = document.getElementById("anim5");
        anim3.style.display = "block";
        anim4.style.display = "block";
        anim5.style.display = "block";
        setTimeout(() => {
            anim3.classList.add("visible");
            anim4.classList.add("visible");
            anim5.classList.add("visible");
        }, 10);
    });
    document.getElementById("anim6").addEventListener("click", function () {

        const anim8 = document.getElementById("anim8");
        const anim9 = document.getElementById("anim9");
        const anim10 = document.getElementById("anim10");
        const anim11 = document.getElementById("anim11");
        anim8.style.display = "block";
        anim9.style.display = "block";
        anim10.style.display = "block";
        anim11.style.display = "block";
        setTimeout(() => {
            anim8.classList.add("visible");
            anim9.classList.add("visible");
            anim10.classList.add("visible");
            anim11.classList.add("visible");
        }, 10);
    });
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                //  window.location.href = '../AV_FI15';
                document.location.href = "veeva:gotoSlide(AV_FI15.zip)";
             }else if (direction == 'right') { // retrocede
                //  window.location.href = '../AV_FI13';
                document.location.href = "veeva:gotoSlide(AV_FI13.zip)";
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
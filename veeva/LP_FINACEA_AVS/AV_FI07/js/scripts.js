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

    // CAMBIOS AL SELECCIONAR
    /* CUADRANTE 1 */
    document.getElementById("anim9").addEventListener("click", function () {
        document.getElementById("anim4").style.display = "block";

        const anim10 = document.getElementById("anim10");
        anim10.style.display = "block";
        setTimeout(() => {
            anim10.classList.add("visible");
        }, 10);

        document.getElementById("anim8").classList.add("img-anim8");
        document.getElementById("anim9").classList.add("img-anim9");
    });
    /* CUADRANTE 2 */
    document.getElementById("anim12").addEventListener("click", function () {
        document.getElementById("anim5").style.display = "block";

        const anim13 = document.getElementById("anim13");
        anim13.style.display = "block";
        setTimeout(() => {
            anim13.classList.add("visible");
        }, 10);

        document.getElementById("anim11").classList.add("img-anim11");
        document.getElementById("anim12").classList.add("img-anim12");

        const anim14 = document.getElementById("anim14");
        anim14.classList.add("reveal");
    });
    /* CUADRANTE 3 */
    document.getElementById("anim16").addEventListener("click", function () {
        document.getElementById("anim6").style.display = "block";

        const anim17 = document.getElementById("anim17");
        anim17.style.display = "block";
        setTimeout(() => {
            anim17.classList.add("visible");
        }, 10);

        document.getElementById("anim15").classList.add("img-anim15");
        document.getElementById("anim16").classList.add("img-anim16");

        const anim18 = document.getElementById("anim18");
        anim18.classList.add("reveal");
    });
    /* CUADRANTE 4 */
    document.getElementById("anim20").addEventListener("click", function () {
        document.getElementById("anim7").style.display = "block";

        const anim21 = document.getElementById("anim21");
        anim21.style.display = "block";
        setTimeout(() => {
            anim21.classList.add("visible");
        }, 10);

        document.getElementById("anim19").classList.add("img-anim19");
        document.getElementById("anim20").classList.add("img-anim20");

        const anim22 = document.getElementById("anim22");
        anim22.classList.add("reveal");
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
        document.location.href = "veeva:gotoSlide(AV_FI1.zip)";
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
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                //  window.location.href = '../AV_FI08';
                document.location.href = "veeva:gotoSlide(AV_FI08.zip)";
             }else if (direction == 'right') { // retrocede
                //  window.location.href = '../AV_FI06';
                document.location.href = "veeva:gotoSlide(AV_FI06.zip)";
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
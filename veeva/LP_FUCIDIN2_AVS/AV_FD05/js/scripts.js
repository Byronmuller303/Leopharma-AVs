$(document).ready(function(){
    //Menu----------------
    let home     = document.getElementById("home");
    let cascli = document.getElementById("cascli");
    let indica = document.getElementById("indica");
    let estruc = document.getElementById("estruc");
    let vencli = document.getElementById("vencli");
    let presen = document.getElementById("presen");
    let piedia = document.getElementById("piedia");
    let fucidi = document.getElementById("fucidi");
    let refere = document.getElementById("refere");

    /* BOTÓN PARA PORTAFOLIO */
    let portf  = document.getElementById("botonP");

    //INICIO Menu-----------------------------
    home.addEventListener("click", function() {
        // window.location.href = "../AV_FD01";
        document.location.href = "veeva:gotoSlide(AV_FD01.zip)";
    });
    
    cascli.addEventListener("click", function() {
        // window.location.href = "../AV_FD02";
        document.location.href = "veeva:gotoSlide(AV_FD02.zip)";
    });
    
    indica.addEventListener("click", function() {
        // window.location.href = "../AV_FD04";
        document.location.href = "veeva:gotoSlide(AV_FD04.zip)";
    });

    estruc.addEventListener("click", function() {
        // window.location.href = "../AV_FD05";
        document.location.href = "veeva:gotoSlide(AV_FD05.zip)";
    });
    
    vencli.addEventListener("click", function() {
        // window.location.href = "../AV_FD06";
        document.location.href = "veeva:gotoSlide(AV_FD06.zip)";
    });

    presen.addEventListener("click", function() {
        // window.location.href = "../AV_FD08";
        document.location.href = "veeva:gotoSlide(AV_FD08.zip)";
    });
    
    piedia.addEventListener("click", function() {
        // window.location.href = "../AV_FD09";
        document.location.href = "veeva:gotoSlide(AV_FD09.zip)";
    });

    fucidi.addEventListener("click", function(event) {
        // window.location.href = "../AV_FD10";
        document.location.href = "veeva:gotoSlide(AV_FD10.zip)";
    });

    refere.addEventListener("click", function(event) {
        // window.location.href = "../AV_FD12";
        document.location.href = "veeva:gotoSlide(AV_FD12.zip)";
    });

    portf.addEventListener("click", function(event) {
        // window.location.href = "../AV_FD11";
        document.location.href = "veeva:gotoSlide(AV_FD11.zip)";
    });
    //FIN Menu-----------------------------
    
    // CAMBIOS AL SELECCIONAR
    /* NÚMERO 1 */
    document.getElementById("anim3").addEventListener("click", function () {
        document.getElementById("anim4").style.display = "block";
        document.getElementById("anim5").style.display = "block";

        const anim4 = document.getElementById("anim4");
        const anim5 = document.getElementById("anim5");
        anim4.style.display = "block";
        setTimeout(() => {
            anim4.classList.add("visible");
        }, 10);
        anim5.style.display = "block";
        setTimeout(() => {
            anim5.classList.add("visible");
        }, 10);

        document.getElementById("anim4").classList.add("img-anim4");
        document.getElementById("anim5").classList.add("img-anim5");
    });
    /* NÚMERO 2 */
    document.getElementById("anim6").addEventListener("click", function () {
        document.getElementById("anim7").style.display = "block";
        document.getElementById("anim8").style.display = "block";

        const anim7 = document.getElementById("anim7");
        const anim8 = document.getElementById("anim8");
        anim7.style.display = "block";
        setTimeout(() => {
            anim7.classList.add("visible");
        }, 10);
        anim8.style.display = "block";
        setTimeout(() => {
            anim8.classList.add("visible");
        }, 10);

        document.getElementById("anim7").classList.add("img-anim7");
        document.getElementById("anim8").classList.add("img-anim8");
    });
    /* NÚMERO 3 */
    document.getElementById("anim9").addEventListener("click", function () {
        document.getElementById("anim10").style.display = "block";
        document.getElementById("anim11").style.display = "block";

        const anim10 = document.getElementById("anim10");
        const anim11 = document.getElementById("anim11");
        anim10.style.display = "block";
        setTimeout(() => {
            anim10.classList.add("visible");
        }, 10);
        anim11.style.display = "block";
        setTimeout(() => {
            anim11.classList.add("visible");
        }, 10);

        document.getElementById("anim10").classList.add("img-anim10");
        document.getElementById("anim11").classList.add("img-anim11");
    });
    /* NÚMERO 4 */
    document.getElementById("anim12").addEventListener("click", function () {
        document.getElementById("anim13").style.display = "block";
        document.getElementById("anim14").style.display = "block";

        const anim13 = document.getElementById("anim13");
        const anim14 = document.getElementById("anim14");
        anim13.style.display = "block";
        setTimeout(() => {
            anim13.classList.add("visible");
        }, 10);
        anim14.style.display = "block";
        setTimeout(() => {
            anim14.classList.add("visible");
        }, 10);

        document.getElementById("anim13").classList.add("img-anim13");
        document.getElementById("anim14").classList.add("img-anim14");
    });
});

$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                //  window.location.href = '../AV_FD06';
                document.location.href = "veeva:gotoSlide(AV_FD06.zip)";
             }else if (direction == 'right') { // retrocede
                //  window.location.href = '../AV_FD04';
                document.location.href = "veeva:gotoSlide(AV_FD04.zip)";
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
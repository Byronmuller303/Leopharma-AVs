$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza 
                 window.location.href = '../AV_DA05';
             } else if (direction == 'right'){ // retrocede
                window.location.href = '../AV_DA03';
             }
             
         },
         threshold: 75,
         allowPageScroll: "auto"
     });
});
$(document).ready(function(){
    let portf  = document.getElementById("botonP");
    portf.addEventListener("click", function(event) {
        window.location.href = "../AV_DA05";
    });
    //FIN Menu-----------------------------
});
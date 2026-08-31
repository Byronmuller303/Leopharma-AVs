$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                //  window.location.href = '../AV_FI01MP';
                document.location.href = "veeva:gotoSlide(AV_FI01MP.zip)";
             }
         },
         threshold: 75,
         allowPageScroll: "auto"
     });
});
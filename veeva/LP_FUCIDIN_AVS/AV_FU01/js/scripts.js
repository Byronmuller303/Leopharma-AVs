$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 //window.location.href = '../AV_FU02';
                 document.location.href = "veeva:gotoSlide(AV_FU02.zip)";
             }
         },
         threshold: 75,
         allowPageScroll: "auto"
     });
});
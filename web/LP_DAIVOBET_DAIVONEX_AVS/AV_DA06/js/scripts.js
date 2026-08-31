$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'right') { // avanza
                 window.location.href = '../AV_DA05';
             }
         },
         threshold: 75,
         allowPageScroll: "auto"
     });
});
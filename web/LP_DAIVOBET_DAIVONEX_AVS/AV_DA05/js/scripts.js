$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza 
                 window.location.href = '../AV_DA06';
             } else if (direction == 'right'){ // retrocede
                window.location.href = '../AV_DA04';
             }
             
         },
         threshold: 75,
         allowPageScroll: "auto"
     });
});
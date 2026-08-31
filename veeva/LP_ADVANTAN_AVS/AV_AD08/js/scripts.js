$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                 //window.location.href = '../AV_AD09';
                 document.location.href = "veeva:gotoSlide(AV_AD09.zip)";
             }else if (direction == 'right') { // retrocede
                 //window.location.href = '../AV_AD07';
                 document.location.href = "veeva:gotoSlide(AV_AD07.zip)";
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
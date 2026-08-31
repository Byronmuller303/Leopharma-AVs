$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                //  window.location.href = '../AV_FD12';
                document.location.href = "veeva:gotoSlide(AV_FD12.zip)";
             }else if (direction == 'right') { // retrocede
                //  window.location.href = '../AV_FD10';
                document.location.href = "veeva:gotoSlide(AV_FD10.zip)";
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
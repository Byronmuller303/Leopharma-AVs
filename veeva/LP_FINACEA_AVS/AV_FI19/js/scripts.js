$(function() {
    var producto = localStorage.getItem('selectedProducto');

     $("#mainWrapper").swipe({
         //Generic swipe handler for all directions
         swipe: async function(event, direction, distance, duration, fingerCount, fingerData) {
             if (direction == 'left') { // avanza
                //  window.location.href = '../AV_FI20';
                document.location.href = "veeva:gotoSlide(AV_FI20.zip)";
             }else if (direction == 'right') { // retrocede
                // window.location.href = '../AV_FI18';
                document.location.href = "veeva:gotoSlide(AV_FI18.zip)";
            }
         },
         threshold: 75,
         allowPageScroll: "auto",
         preventDefaultEvents: false
     });
});
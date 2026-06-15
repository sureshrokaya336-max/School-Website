let mainImage =
document.getElementById("mainImage");

let smallImages =
document.querySelectorAll(".small-images img");

function changeImage(img){

    // Change main image
    mainImage.src = img.src;

    // Remove active class
    smallImages.forEach(function(image){

        image.classList.remove("active");

    });

    // Add active class
    img.classList.add("active");
}


/* AUTO CHANGE EVERY 3 SECONDS */
setInterval(autoSlide, 3000);
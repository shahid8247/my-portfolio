let images = document.querySelectorAll("img");
let index = 0;

function showImage() {
    images.forEach(img => img.classList.remove("active"));
    images[index].classList.add("active");
}

function next() {
    index = (index + 1) % images.length;
    showImage();
}

function prev() {
    index = (index - 1 + images.length) % images.length;
    showImage();
}

let slider = setInterval(next, 2000);

function play() {
    clearInterval(slider);
    slider = setInterval(next, 2000);
}

function pause() {
    clearInterval(slider);
}
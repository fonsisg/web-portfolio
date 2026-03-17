
const images = document.querySelectorAll(".carousel-images img");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let index = 0;

function showImage(i){
    images.forEach(img => img.classList.remove("active"));
    images[i].classList.add("active");
}

next.addEventListener("click", () => {
    index++;
    if(index >= images.length){
        index = 0;
    }
    showImage(index);
});

prev.addEventListener("click", () => {
    index--;
    if(index < 0){
        index = images.length - 1;
    }
    showImage(index);
});

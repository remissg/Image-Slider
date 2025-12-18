const images = [
    "https://picsum.photos/id/1015/800/400",
    "https://picsum.photos/id/1016/800/400",
    "https://picsum.photos/id/1018/800/400",
    "https://picsum.photos/id/1020/800/400",
    "https://picsum.photos/id/1023/800/400",
    "https://picsum.photos/id/1024/800/400",
    "https://picsum.photos/id/1026/800/400",
    "https://picsum.photos/id/1028/800/400",
    "https://picsum.photos/id/1029/800/400",
    "https://picsum.photos/id/1032/800/400",
    "https://picsum.photos/id/1033/800/400",
    "https://picsum.photos/id/1035/800/400",
    "https://picsum.photos/id/1036/800/400",
    "https://picsum.photos/id/1037/800/400",
    "https://picsum.photos/id/1039/800/400",
    "https://picsum.photos/id/1040/800/400",
    "https://picsum.photos/id/1067/800/400",
    "https://picsum.photos/id/1043/800/400",
    "https://picsum.photos/id/1044/800/400",
    "https://picsum.photos/id/1045/800/400",
    "https://picsum.photos/id/1047/800/400",
    "https://picsum.photos/id/1049/800/400",
    "https://picsum.photos/id/1050/800/400",
    "https://picsum.photos/id/1051/800/400",
    "https://picsum.photos/id/1054/800/400",
    "https://picsum.photos/id/1055/800/400",
    "https://picsum.photos/id/1057/800/400",
    "https://picsum.photos/id/1058/800/400",
    "https://picsum.photos/id/1060/800/400",
    "https://picsum.photos/id/1061/800/400",
    "https://picsum.photos/id/1063/800/400",
    "https://picsum.photos/id/1065/800/400",
    
];

const slidesContainer = document.querySelector(".slides");
const dotsContainer = document.querySelector(".dots");
const slider = document.getElementById("slider");
const heading = document.querySelector("h1");

const headingColors = [
    "#6c63ff", // Original Purple
    "#ff6584", // Pink
    "#3eaf7c", // Green
    "#ffc107", // Amber
    "#00bcd4", // Cyan
    "#9c27b0"  // Violet
];

let index = 0;
let interval;
let startX = 0;

/* Create slides & dots dynamically */
images.forEach((img, i) => {
    const image = document.createElement("img");
    image.src = img;
    image.className = "slide";
    if (i === 0) image.classList.add("active");
    slidesContainer.appendChild(image);

    const dot = document.createElement("span");
    dot.className = "dot";
    if (i === 0) dot.classList.add("active");
    dot.onclick = () => showSlide(i);
    dotsContainer.appendChild(dot);
});

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));
    slides[i].classList.add("active");
    dots[i].classList.add("active");
    heading.style.color = headingColors[i % headingColors.length];
    index = i;
}

/* Buttons */
document.querySelector(".next").onclick = () => {
    index = (index + 1) % slides.length;
    showSlide(index);
};

document.querySelector(".prev").onclick = () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
};

/* Auto-play */
function startAutoPlay() {
    interval = setInterval(() => {
        index = (index + 1) % slides.length;
        showSlide(index);
    }, 3000);
}

function stopAutoPlay() {
    clearInterval(interval);
}

startAutoPlay();

/* Pause on hover */
slider.addEventListener("mouseenter", stopAutoPlay);
slider.addEventListener("mouseleave", startAutoPlay);

/* Swipe support (mobile) */
slider.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
});

slider.addEventListener("touchend", e => {
    let endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) {
        index = (index + 1) % slides.length;
    } else if (endX - startX > 50) {
        index = (index - 1 + slides.length) % slides.length;
    }
    showSlide(index);
});

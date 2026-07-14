const products = [
  {
    nama: "Kaos Singlet",

    gambar: "images/kaos-singlet.jpg",
  },

  {
    nama: "Sepatu Casual",

    gambar: "images/sepatu-casual.jpg",
  },

  {
    nama: "SweatShort",

    gambar: "images/sweatshort.jpg",
  },
];

const container = document.getElementById("product-grid");

products.forEach((item) => {
  container.innerHTML += `

<div style="background:white;border-radius:10px;overflow:hidden;box-shadow:0 5px 15px rgba(0,0,0,.1);">

<img src="${item.gambar}" style="width:100%;height:300px;object-fit:cover;">

<div style="padding:20px;">

<h3>${item.nama}</h3>





</div>

</div>

`;
});

const slides = document.querySelector(".slides");
const slide = document.querySelectorAll(".slide");

let index = 0;

function showSlide() {
  slides.style.transform = `translateX(-${index * 100}%)`;
}

document.querySelector(".next").onclick = () => {
  index++;

  if (index >= slide.length) {
    index = 0;
  }

  showSlide();
};

document.querySelector(".prev").onclick = () => {
  index--;

  if (index < 0) {
    index = slide.length - 1;
  }

  showSlide();
};

setInterval(() => {
  index++;

  if (index >= slide.length) {
    index = 0;
  }

  showSlide();
}, 4000);

let elements = document.querySelectorAll(".hidden");
let observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.5,
  }
);
elements.forEach((element) => {
  observer.observe(element);
});
const books = [
  {
    title: "نحن نقص عليك",
    author: "Adham Al-Sharqawi",
    release: "2023",
    price: 150,
    rate: 5,
    image: "images/image8.jpg",
  },
  {
    title: "لا تكن لطيفًا أكثر من اللازم",
    author: "Duke Robinson",
    release: "2023",
    price: 100,
    rate: 4,
    image: "images/image2.jpg",
  },
  {
    title: "استراحة نفسية",
    author: "Karim Ismail",
    release: "2023",
    price: 105,
    rate: 4,
    image: "images/image3.jpg",
  },
  {
    title: "ممتلئ بالفراغ",
    author: "Imad Rashad",
    release: "2023",
    price: 90,
    rate: 4,
    image: "images/image4.jpeg",
  },
  {
    title: "العادات الذرية",
    author: "James Clear",
    release: "2023",
    price: 100,
    rate: 5,
    image: "images/image5.jpeg",
  },
  {
    title: "أحببت وغدًا",
    author: "Imad Rashad",
    release: "2023",
    price: 105,
    rate: 4,
    image: "images/image6.jpeg",
  },
  {
    title: "إن ربي لطيف",
    author: "Abd El-Rahman Massad",
    release: "2023",
    price: 105,
    rate: 5,
    image: "images/image7.jpg",
  },
  {
    title: "لأنك الله",
    author: "علي بن جابر",
    release: "2023",
    price: 90,
    rate: 5,
    image: "images/image9.webp",
  },
  {
    title:"لأ بطعم الفلامنكو",
    author: "Mohamed Taha",
    release: "2022",
    price: 130,
    rate: 5,
    image: "images/image10.jpeg",
  },
];

// Inject books
const slider = document.getElementById("book-slider");

books.forEach((book) => {
  const bookDiv = document.createElement("div");
  bookDiv.classList.add("book");

  bookDiv.innerHTML = `
    <img src="${book.image}" alt="Book Cover">
    <h3>${book.title}</h3>
    <p>Author: ${book.author}</p>
    <p>Release Date: ${book.release}</p>
    <p>Price: ${book.price}</p>
    <p>Rate: ${"★".repeat(book.rate)}${"☆".repeat(5 - book.rate)}</p>
  `;

  slider.appendChild(bookDiv);
});

// Carousel scroll
document.getElementById("prev").addEventListener("click", () => {
  slider.scrollBy({ left: -220, behavior: "smooth" });
});

document.getElementById("next").addEventListener("click", () => {
  slider.scrollBy({ left: 220, behavior: "smooth" });
});

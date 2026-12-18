// Get the search input and all game cards.
const searchInput = document.querySelector(".search");
const gameCards = document.querySelectorAll(".game-card");

// Listen for any input changes on the search field.
searchInput.addEventListener("input", function () {
  
  const query = searchInput.value.toLowerCase().trim();

  // Loop through each game card.
  gameCards.forEach((card) => {
    // Select the <h3> element within the card that holds the game title.
    const titleElement = card.querySelector("h3");

    if (titleElement) {
      // Convert the title's text content to lowercase.
      const titleText = titleElement.textContent.toLowerCase();

      // Check if the title contains the search query.
      if (titleText.includes(query)) {
       
        card.style.display = "";
      } else {
        
        card.style.display = "none";
      }
    }
  });
});

const navbar = document.getElementById("navbar");

function openSidebar() {
  navbar.classList.add("show");
}
function closeSidebar() {
  navbar.classList.remove("show");
}

let slideIndex = 1;
showSlides(slideIndex);


function plusSlides(n) {
  showSlides((slideIndex += n));
}


function currentSlide(n) {
  showSlides((slideIndex = n));
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("fade");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
}

const API_KEY = "SONR4fefWiGLzZAQoHrnKDDjVkrmgM9YAXshL1WrA3MeEsafrGsmL32q";
const baseURL = "https://api.pexels.com/v1/search?query=";

const loadImages = (query) => {
  fetch(baseURL + query, {
    headers: {
      Authorization: API_KEY,
    },
  })
    .then((res) => {
      if (res.ok) {
        return res.json();
      } else {
        throw new Error("Errore nel recupero immagini");
      }
    })
    .then((data) => {
      console.log("DATI PEXELS", data);

      const images = document.querySelectorAll(".card img");

      images.forEach((img) => {
        const photo = data.photos.shift();

        if (photo) {
          img.src = photo.src.medium;

          const card = img.closest(".card");
          const smallText = card.querySelector("small");

          smallText.innerText = photo.id;
        }
      });
    })
    .catch((err) => {
      console.log("ERRORE", err);
      alert("Errore nel caricamento immagini");
    });
};

document.querySelector(".btn-primary").addEventListener("click", () => loadImages("hamsters"));

document.querySelector(".btn-secondary").addEventListener("click", () => loadImages("tigers"));

const hideButtons = document.querySelectorAll(".btn-hide");

hideButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const card = event.target.closest(".col-md-4");
    card.classList.add("d-none");
  });
});
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-btn");

searchButton.addEventListener("click", () => {
  const query = searchInput.value.trim();

  if (query !== "") {
    loadImages(query);
  }
});

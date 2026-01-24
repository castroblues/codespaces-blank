// Lukas's Meme Generator
// ---------------------------------------------------------------
// get elements
const area1 = document.getElementById("area1");
const form = document.getElementById("meme-form");
const topTextInput = document.getElementById("top-text");
const bottomTextInput = document.getElementById("bottom-text");
const imgUrlInput = document.getElementById("img-url");
const displayMemesBox = document.getElementById("display-memes-box");

topTextInput.value = "";
bottomTextInput.value = "";
imgUrlInput.value = "";

topTextInput.validity.valid = false;
bottomTextInput.validity.valid = false;
imgUrlInput.validity.valid = false;

// create variables counter - pull from local storage first - if none create in local storage
let counter = 0;

// memes array of meme objects created by form
let memes = [
  {
    id: 1,
    topText: "Running late for work",
    bottomText: "Left keys in kids lunchbox",
    imgUrl:
      "https://uploads.dailydot.com/2018/10/olli-the-polite-cat.jpg?q=65&auto=format&w=2270&ar=2:1&fit=crop",
  },
  {
    id: 2,
    topText: "Forgot to take medicine",
    bottomText: "Not gonna last much longer",
    imgUrl:
      "https://tse2.mm.bing.net/th/id/OIP.M5SrHxnoaCo45FOGCb4CYgHaEo?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 3,
    topText: "Cant Stop",
    bottomText: "If you never stop stopping",
    imgUrl:
      "https://i.pinimg.com/originals/f1/19/fd/f119fd15393843e0b5309eade43c983d.jpg",
  },
];

// error box
let errorBox = function (message) {
  let errorBox = ` <div id="error-box">
                    <h1 id="error-text">${message}</h1>
                   </div>`;
  return errorBox;
};

// top text validation
topTextInput.addEventListener("input", function () {
  if (topTextInput.validity.typeMismatch) {
    topTextInput.setCustomValidity("Please enter some text");
    topTextInput.reportValidity();
    topTextInput.focus();
  } else {
    topTextInput.setCustomValidity("");
  }
});

// bottom text validation
bottomTextInput.addEventListener("input", function () {
  if (bottomTextInput.validity.valueMissing) {
    bottomTextInput.setCustomValidity("Please enter some text");
    bottomTextInput.reportValidity();
    bottomTextInput.focus();
  } else {
    bottomTextInput.setCustomValidity("");
  }
});

// img url validation
imgUrlInput.addEventListener("input", function () {
  if (imgUrlInput.validity.typeMismatch) {
    imgUrlInput.setCustomValidity("Please enter a valid URL");
    imgUrlInput.reportValidity();
    imgUrlInput.focus();
  } else {
    imgUrlInput.setCustomValidity("");
  }
});

// when form submitted store values in an object and add to the memes array
function handleSubmit(event) {
  // prevent default form submission
  event.preventDefault();

  // check if form is valid
  if (topTextInput.validity.valid === false || topTextInput.value === "") {
    topTextInput.reportValidity();
    topTextInput.scrollIntoView({ behavior: "smooth" });
    topTextInput.focus();
    return;
  } else if (
    bottomTextInput.validity.valid === false ||
    bottomTextInput.value === ""
  ) {
    bottomTextInput.reportValidity();
    bottomTextInput.scrollIntoView({ behavior: "smooth" });
    bottomTextInput.focus();
    return;
  } else if (imgUrlInput.validity.valid === false || imgUrlInput.value === "") {
    imgUrlInput.reportValidity();
    imgUrlInput.scrollIntoView({ behavior: "smooth" });
    imgUrlInput.focus();
    return;
  }

  // create new meme object from form
  let newMeme = {
    id: counter,
    topText: topTextInput.value,
    bottomText: bottomTextInput.value,
    imgUrl: imgUrlInput.value,
  };

  // add new meme object to memes array
  memes.push(newMeme);

  // update counter
  counter++;

  // clear form inputs
  topTextInput.value = "";
  bottomTextInput.value = "";
  imgUrlInput.value = "";

  // clear form inputs validity
  topTextInput.setCustomValidity("");
  bottomTextInput.setCustomValidity("");
  imgUrlInput.setCustomValidity("");

  // update display memes box
  createMemeBoxes();

  document
    .getElementById("display-memes-box")
    .scrollIntoView({ behavior: "smooth" });
  return;
}

// Function to toggle background image to display or hide
function toggleDisplay() {
  if (
    area1.querySelector(".background-image-1").style.display === "none" ||
    area1.querySelector(".background-image-1").style.display === ""
  ) {
    area1.querySelector(".background-image-1").style.display = "block";
  } else {
    area1.querySelector(".background-image-1").style.display = "none";
  }
}
// run toggleDisplay every x seconds causing the background image to toggle
// (sign lights appear animated)
setInterval(toggleDisplay, 500);

// create meme boxes for each meme in memes array except last one
function createMemeBoxes() {
  displayMemesBox.innerHTML = "";
  for (let i = 0; i < memes.length; i++) {
    let box = document.createElement("div");
    box.id = "Box-" + memes[i].id;
    box.classList.add("box");
    box.innerHTML = `<button type="button" id="close-button">X</button>
        <div class="meme-image">
            <div class="top-text">
                <h1>${memes[i].topText}</h1>
            </div>
            <div class="bottom-text">
                <h1>${memes[i].bottomText}</h1>
            </div>
        </div>`;
    box.querySelector(".meme-image").style.backgroundImage =
      "url(" + memes[i].imgUrl + ")";
    box.querySelector("#close-button").addEventListener("click", function () {
      box.style.backgroundColor = "white";
      box.querySelector(".meme-image").style.display = "none";
      setInterval(function () {
        box.remove();
        memes.splice(i, 1);
      }, 200);
    });
    displayMemesBox.append(box);
  }
}

// after DOM loaded
document.addEventListener("DOMContentLoaded", function () {
  // create meme boxes
  createMemeBoxes();
});

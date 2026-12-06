/* =====================================================
   SCRIPT.JS  -  makes the page work.
   You don't need to edit this file to change pictures.
   (Pictures and products live in settings.js)
   ===================================================== */

// ---------- 1. Put the fixed pictures on the page ----------

// Finds an <img> by its id and gives it a picture file
function setPicture(id, file) {
    document.getElementById(id).src = file;
}

setPicture("logo",     pictures.logo);
setPicture("heroText", pictures.heroText);
setPicture("featured", pictures.featured);
setPicture("step1",    pictures.step1);
setPicture("step2",    pictures.step2);
setPicture("step3",    pictures.step3);

// The big background picture at the top
document.getElementById("home").style.backgroundImage =
    "url('" + pictures.heroBackground + "')";


// ---------- 2. Show products ----------

const productList = document.getElementById("product-list");

// Draws a card for every product in the list it is given
function showProducts(listToShow) {
    productList.innerHTML = "";   // clear old cards first

    for (const product of listToShow) {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.depth} &bull; ${product.tone}</p>
            </div>
        `;
    }

    // If nothing matches, say so
    if (listToShow.length === 0) {
        productList.innerHTML = "<p>No shades match. Try another filter!</p>";
    }
}


// ---------- 3. Shade filters (depth and tone) ----------

let chosenDepth = "All";   // what the shopper picked
let chosenTone  = "All";

// Keeps only the products that match both choices
function applyFilters() {
    const matches = products.filter(function (product) {
        const depthOk = (chosenDepth === "All") || (product.depth === chosenDepth);
        const toneOk  = (chosenTone  === "All") || (product.tone  === chosenTone);
        return depthOk && toneOk;
    });
    showProducts(matches);
}

// Highlights the chosen button in a group
function highlight(buttons, chosenButton) {
    for (const button of buttons) {
        button.classList.remove("active");
    }
    chosenButton.classList.add("active");
}

// Depth buttons
const depthButtons = document.querySelectorAll("#depths button");
for (const button of depthButtons) {
    button.addEventListener("click", function () {
        chosenDepth = button.dataset.depth;
        highlight(depthButtons, button);
        applyFilters();
    });
}

// Tone buttons
const toneButtons = document.querySelectorAll("#tones button");
for (const button of toneButtons) {
    button.addEventListener("click", function () {
        chosenTone = button.dataset.tone;
        highlight(toneButtons, button);
        applyFilters();
    });
}


// ---------- 4. Lookbook photos ----------

const lookbookList = document.getElementById("lookbook-list");
for (const file of lookbook) {
    lookbookList.innerHTML += `<img src="${file}" alt="Lookbook photo">`;
}


// ---------- 5. Start the page with every product showing ----------
showProducts(products);
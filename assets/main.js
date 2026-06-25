console.log("script caricato");

const url = "https://yesno.wtf/api";
const img = document.querySelector("img");
const p = document.querySelector("p");

fetch(url)
    .then(res => res.json())
    .then(data => {
        console.log(data);
        img.src = data.image;
        p.textContent = data.answer;
    });
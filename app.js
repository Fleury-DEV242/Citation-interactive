import { citations } from "./ressources/app.js";

const textCitation = document.querySelector(".text-citation");
const auteur = document.querySelector(".text-author");
const btnCitation = document.querySelector(".btn-generation");

const changeCitation = () => {
  let randomNumber = Math.floor(Math.random() * 5);
  console.log(randomNumber);

  textCitation.textContent = citations[randomNumber].texte;
  auteur.textContent = "🗣️" + citations[randomNumber].auteur;
};
changeCitation();


btnCitation.addEventListener("click", changeCitation);

const mainTitle = document.getElementById("main-title")
console.log(mainTitle)

const textes = document.getElementsByClassName("texte")
console.log(textes)

const allLi = document.querySelectorAll("li")
console.log(allLi)

const btnClick = document.querySelector("#btnClick")
const inputTxt = document.querySelector("#inputTxt")
const resultat = document.querySelector("#resultat")

btnClick;addEventListener('click', () => {
    console.log("Bouton cliqué !")
})
inputTxt.addEventListener('input', (e)=> { 
    resultat.textContent = e.target.value
})
btnClick.addEventListener('mouseenter', () => {
    btnClick.style.backgroundColor = ' #a72828 '
})

btnClick.addEventListener('mouseleave', () => {
    btnClick.style.backgroundColor = ' #fff'
})






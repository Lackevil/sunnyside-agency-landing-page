// Styles

import '../scss/main.scss'

// Burger

const burgerBtn = document.querySelector('#burgerBtn')
const nav = document.querySelector('.nav')

burgerBtn.addEventListener('click', () => {
  burgerBtn.classList.toggle('active')
  nav.classList.toggle('active')
})

// dropdwon basket active and disable
const basket = document.querySelector('.fa-shopping-basket')
const dropdown = document.querySelector('.basket--dropdown')


basket.addEventListener('click', function () {
    if (dropdown.classList.contains('active')) {
        dropdown.classList.remove('active')
    } else {
        dropdown.classList.add('active')
    }
})

// sticky menu breakAfter
const header = document.querySelector('.header--menu')
const sticky = header.offsetTop

window.onscroll = () => {
    if (window.pageYOffset > sticky) {
        header.classList.add('sticky')
    } else {
        header.classList.remove('sticky')
    }
}
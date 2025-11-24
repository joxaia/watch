import cart from "./cart.js";
import proudct from "./proudct.js";
const innitcart =()=>{
    let list = document.querySelector(".listcart")
    fetch(`./cart.html`)
    .then((Response)=>Response.text())
    .then((html)=>{
        list.innerHTML = html
        cart()
    });
}
innitcart()

const innitpro = ()=>{
    let list = document.querySelector(".listpros")

    proudct.forEach((pro)=>{
        let listcards = document.createElement("div")
        listcards.classList.add("item")
        listcards.innerHTML = `
        <a href="details.html?id=${pro.id}">
        <img src="${pro.img}">
        </a>

        <h3 class="name">${pro.name}</h3>
        `
        let ulcolors = document.createElement("ul")
        ulcolors.classList.add("colors")
        listcards.appendChild(ulcolors)
        list.appendChild(listcards)
        pro.varient.forEach((varie)=>{
            let licolors = document.createElement("li")
            licolors.style.backgroundColor = varie.color
            licolors.classList.add("colorsvarie")
            licolors.setAttribute("data-id",varie.id)
            ulcolors.appendChild(licolors)
            licolors.addEventListener("click",()=>{
                price.textContent = varie.price + `$`
            })
        })
        let price = document.createElement("h3")
        price.classList.add("price")
        price.textContent = pro.price +`$`
        listcards.appendChild(price)
        let btn = document.createElement("button")
        btn.textContent = "SHOW MORE"
        btn.classList.add("showmore")
        btn.addEventListener("click",()=>{
            window.location.href = `details.html?id=${pro.id}`
        })
        btn.setAttribute("data-id",pro.id)
        listcards.appendChild(btn)

    })
}
innitpro()


let sliderarray = Array.from(document.querySelectorAll(".slider div"))
console.log(sliderarray)

let curentslide = 0
let sliderlength = sliderarray.length

const nextslide = () => {
    curentslide++
    if(curentslide >= sliderlength){
        curentslide = 0
    }
    checker()
}

const checker = () => {
    remover()
    sliderarray[curentslide].classList.add("active")
}

const remover = () => {
    sliderarray.forEach((slide) => {
        slide.classList.remove("active")
    })
}

checker()
setInterval(nextslide, 4000)

let desc = document.getElementById("DECOVER")
desc.addEventListener("click",()=>{
    window.location.href = `./proudctpadge.html`
})
let cat = document.querySelector(".collection")
cat.addEventListener("click",()=>{
    window.location.href = `./proudctpadge.html`
})

window.onload = () => {
  window.onscroll = () => {
    let sec = document.querySelector(".sec-1");
    let header = document.querySelector(".listcart")
    let sec2 = document.querySelector(".sec-2")
    let img = document.querySelector(".sec-3 img")
    let text = document.querySelector(".text-1")
    let text2 = document.querySelector(".text-2")
    if (!sec) return;

    if (window.scrollY >= sec.offsetTop - 500) {
      sec.classList.add("active");
    } else {
      sec.classList.remove("active");
    }
        if(window.scrollY >= 120){
        header.classList.add("active")
    }else{
        header.classList.remove("active")
    }
    if(window.scrollY >= sec.offsetTop + 50){
        sec2.classList.add("active")
    }else{
        sec2.classList.remove("active")
    }
    if(window.scrollY >= sec2.offsetTop -100){
        img.classList.add("active")
    }else{
        img.classList.remove("active")
    }
    if(window.scrollY >= sec.offsetTop + 300){
        text.classList.add("active")
    }else{
        text.classList.remove("active")
    }
    if(window.scrollY >= sec.offsetTop + 300){
        text2.classList.add("active")
    }else{
        text2.classList.remove("active")
    }
  };

};

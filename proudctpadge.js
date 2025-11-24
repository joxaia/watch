import cart from "./cart.js";
import proudct from "./proudct.js";
const innitcart =()=>{
    let list = document.querySelector(".listcart-pro")
    fetch(`./cart.html`)
    .then((Response)=>Response.text())
    .then((html)=>{
        list.innerHTML = html
        cart()
    });
}
innitcart()

const listpro = ()=>{
    let cards = document.querySelector(".listcards-pross")
    proudct.forEach((pro)=>{
        let main = document.createElement("div")
        main.classList.add("prose")
        cards.appendChild(main)
        main.innerHTML = `
        <a href="details.html?id=${pro.id}">
        <img src="${pro.img}">
        </a>
        <h4>${pro.name}</h4>
        <h4>${pro.maindesc}</h4>
        <h4 class="proprice">${pro.price}$</h4>
        `
        let ulcolrs = document.createElement("ul")
        main.appendChild(ulcolrs)
        let price = main.querySelector(".proprice")
        let img = main.querySelector("img")
        pro.varient.forEach((varie)=>{
            let licolors = document.createElement("li")
            licolors.style.backgroundColor = varie.color
            licolors.setAttribute("data-id",varie.id)
            ulcolrs.appendChild(licolors)
            licolors.addEventListener("click",()=>{
                let firstimg = varie.imgs[0]
                img.src = firstimg
                price.textContent = varie.price +`$`
                addbutton.setAttribute("data-id",varie.id)
                
            })
        })
        let addbutton = document.createElement("button")
        addbutton.setAttribute("data-id",pro.id)
        addbutton.textContent = `Add To Cart`
        addbutton.classList.add("addtocart")
        main.appendChild(addbutton)

    })
}
listpro()
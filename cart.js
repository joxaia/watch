import proudct from "./proudct.js";

const cart = () => {
  let header = document.querySelector(".header");
  window.onscroll = () => {
    if (window.scrollY >= 120) {
      header.classList.add("active");
    } else {
      header.classList.remove("active");
    }
  };
  let carticon = document.querySelector(".cart-icons");
  let body = document.querySelector("body");
  let closebutton = document.getElementById("close");
  carticon.addEventListener("click", () => {
    body.classList.toggle("active");
  });
  closebutton.addEventListener("click", () => {
    body.classList.toggle("active");
  });

  let cart = [];

  const setproincart = (position, proudctid, quantity) => {
    if (quantity > 0) {
      if (position < 0) {
        cart.push({
          proudct_id: proudctid,
          quantity: quantity,
        });
      } else {
        cart[position].quantity = quantity;
      }
    } else {
      cart.splice(position, 1);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    refresh();
  };

  const refresh = () => {
    let listhtml = document.querySelector(".list");
    let listquantity = document.querySelector(".counter");
    let lsittotal = document.querySelector(".total");
    listhtml.innerHTML = null;
    let totalquantity = 0;
    let totalprice = 0;
    cart.forEach((item) => {
      let position = proudct.findIndex((value) =>
        value.varient.find((v) => v.id === item.proudct_id)
      );
      let info = proudct[position];
      let varient = info.varient.find((v) => v.id === item.proudct_id);
      let firimg = varient.imgs[0];
      totalquantity = totalquantity + item.quantity;
      totalprice += item.quantity * varient.price;
      let cardcart = document.createElement("div");
      cardcart.innerHTML = `
    <div class="cardeana">
                <div class="titlecart">
                <a href="details.html?id=${info.id}">
                <img src="${firimg}">
                </a>
                <div class="masterleo">
                                        <div class="leno">
                 <h4 class="imo">${info.name}</h4>
                <p>/${varient.color}</p>
                </div>
                <p>${varient.price}$</p>
                </div>

  
                </div>
                <div class="quantitylist">
                <span class="minus" data-id="${varient.id}">-</span>
                <span>${item.quantity}</span>
                <span class="plus" data-id="${varient.id}">+</span>
                <span class="remove" data-id="${varient.id}">remove</span>
                </div>
    </div>

    `;
      listhtml.appendChild(cardcart);
      cardcart.querySelector(".remove").addEventListener("click", (e) => {
        let idremove = e.target.getAttribute("data-id");
        cart = cart.filter((item) => item.proudct_id != idremove);
        localStorage.setItem("cart", JSON.stringify(cart));
        refresh();
      });
    });
    listquantity.textContent = totalquantity;
    lsittotal.textContent = totalprice + `$`;
  };

  // add event
  document.addEventListener("click", (event) => {
    let buttonclick = event.target;
    let proudctid = Number(buttonclick.dataset.id);
    let position = cart.findIndex((value) => value.proudct_id == proudctid);
    let quantity = position < 0 ? 0 : cart[position].quantity;
    if (buttonclick.classList.contains("addtocart")) {
      let qtyelement = document.querySelector(".totalqua");
      let customqty = qtyelement ? parseInt(qtyelement.textContent) : 1;
      quantity += customqty;
      setproincart(position, proudctid, quantity);
      setTimeout(() => {
        body.classList.add("active");
      }, 200);
    }
    if (buttonclick.classList.contains("plus")) {
      quantity++;
      setproincart(position, proudctid, quantity);
    }
    if (buttonclick.classList.contains("minus")) {
      quantity--;
      setproincart(position, proudctid, quantity);
    }
  });

  let logo = document.querySelector(".logo");
  logo.addEventListener("click", () => {
    window.location.href = `./index.html`;
  });
};

export default cart;

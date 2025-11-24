import cart from "./cart.js";
import proudct from "./proudct.js";

const changeImageWithFade = (img, newSrc) => {
    img.style.transition = "opacity 0.4s ease";
    img.style.opacity = "0";
    setTimeout(() => {
        img.src = newSrc;
        img.onload = () => {
            img.style.opacity = "1";
        };
    }, 200);
};

const innitcart = () => {
    let list = document.querySelector(".listcart-details");
    fetch(`./cart.html`)
        .then((Response) => Response.text())
        .then((html) => {
            list.innerHTML = html;
            cart();
        });
};
innitcart();

let slider = document.querySelector(".slider-imgs");
let arrayslider = Array.from(document.querySelectorAll(".slider-imgs img"));
let sliderlenght = arrayslider.length;
let nextbutton = document.getElementById("next");
let prevbutton = document.getElementById("prev");
let curentslide = 0;
let bullarray = Array.from(document.querySelectorAll(".bullimgs img"));

nextbutton.onclick = nextslide;
prevbutton.onclick = prevslide;

function nextslide() {
    curentslide++;
    if (curentslide >= sliderlenght) {
        curentslide = 0;
    }
    cheker();
}

function prevslide() {
    curentslide--;
    if (curentslide < 0) {
        curentslide = sliderlenght - 1;
    }
    cheker();
}

const cheker = () => {
    remover();
    slider.style.transform = `translateX(-${curentslide * 400}px)`;
    bullarray[curentslide].classList.add("active");
};

const remover = () => {
    bullarray.forEach((bull) => {
        bull.classList.remove("active");
    });
};

let slideropen = document.querySelector(".slider-imgs");
let bigslider = document.querySelector(".bigslider");
let closeslider = document.getElementById("closeslider");

slideropen.addEventListener("click", () => {
    bigslider.classList.toggle("active");
});

closeslider.addEventListener("click", () => {
    bigslider.classList.toggle("active");
});

const sliderbigmeca = () => {
    let sliderbig = document.querySelector(".slider-big");
    let sliderbigarray = Array.from(document.querySelectorAll(".slider-big img"));
    let lengthbig = sliderbigarray.length;
    let curent = 0;
    let next = document.getElementById("next-big");
    let prev = document.getElementById("prev-big");

    next.onclick = nextbig;
    prev.onclick = prevbig;

    function nextbig() {
        curent++;
        if (curent >= lengthbig) {
            curent = 0;
        }
        chekerbig();
    }

    function prevbig() {
        curent--;
        if (curent < 0) {
            curent = lengthbig - 1;
        }
        chekerbig();
    }

    const chekerbig = () => {
        sliderbig.style.transform = `translateX(-${curent * 600}px)`;
    };
};
sliderbigmeca();

const innit = () => {
    let proudctid = new URLSearchParams(window.location.search).get(`id`);
    let info = proudct.filter((value) => value.varient.find((varie) => varie.id == proudctid))[0];
    if (!info) {
        window.location.href = `./`;
    }
    let varient = info.varient.find((varie) => varie.id == proudctid);

    document.querySelector(".name-ore").innerText = info.name;
    document.querySelector(".maindesc").innerText = info.maindesc;
    document.querySelector(".secdesc").innerText = info.secdesc;
    document.querySelector(".price").innerText = info.price + `$`;
    let ul = document.querySelector(".ulcolo");

    info.varient.forEach((varie) => {
        let bigslider = document.querySelectorAll(".slider-big img");
        bigslider.forEach((imgsrc, index) => {
            changeImageWithFade(imgsrc, varie.imgs[index]);
        });
    });

    info.varient.forEach((varie) => {
        let imgslider = document.querySelectorAll(".slider-imgs img");
        let bull = document.querySelectorAll(".bullimgs img");
        imgslider.forEach((imgsrc, index) => {
            changeImageWithFade(imgsrc, varie.imgs[index]);
        });
        bull.forEach((imgsrc, index) => {
            changeImageWithFade(imgsrc, varie.imgs[index]);
        });

        let licolors = document.createElement("li");
        licolors.style.backgroundColor = varie.color;
        licolors.setAttribute("data-id", varie.id);
        ul.appendChild(licolors);

        licolors.addEventListener("click", () => {
            document.querySelector(".price").innerText = varie.price + `$`;
            let imgs = document.querySelectorAll(".slider-imgs img");
            let bullimgs = document.querySelectorAll(".bullimgs img");
            let bigslider = document.querySelectorAll(".slider-big img");

            bullimgs.forEach((imgsrc, index) => {
                changeImageWithFade(imgsrc, varie.imgs[index]);
            });
            imgs.forEach((imgsrc, index) => {
                changeImageWithFade(imgsrc, varie.imgs[index]);
            });
            bigslider.forEach((imgsrc, index) => {
                changeImageWithFade(imgsrc, varie.imgs[index]);
            });

            document.querySelector(".addtocart").setAttribute("data-id", varie.id);
        });

        document.querySelector(".addtocart").setAttribute("data-id", info.id);
    });
};
innit();

let slidericons = document.querySelectorAll(".slide-rev-1, .slide-rev-2, .slide-rev-3");
let curentslidearr = 0;
let slidericonslenght = slidericons.length;
slidericons[0].classList.add("active");

setInterval(() => {
    curentslidearr = (curentslidearr + 1) % slidericonslenght;
    check();
}, 3000);

const check = () => {
    remove();
    slidericons[curentslidearr].classList.add("active");
};

let remove = () => {
    slidericons.forEach((sli) => {
        sli.classList.remove("active");
    });
};

const innitmore = () => {
    let proudctid = new URLSearchParams(window.location.search).get("id");
    let listmore = document.querySelector(".listmorecards");

    let otherProducts = proudct.filter((product) =>
        product.varient.every((varie) => varie.id != proudctid)
    );

    otherProducts.forEach((pro) => {
        let card = document.createElement("div");
        card.classList.add("cardnew");
        card.innerHTML = `
            <a href="./details.html?id=${pro.id}">
                <img src="${pro.img}" class="bo">
            </a>
            <h4 class="nameee">${pro.name}</h4>
            <h4 class="price-cards">${pro.price}$</h4>
        `;

        let ul = document.createElement("ul");
        ul.classList.add("ulnews");
        card.appendChild(ul);
        

        let price = card.querySelector(".price-cards");
        let imgs = card.querySelector("img")
        pro.varient.forEach((vari) => {
            let li = document.createElement("li");
            li.style.backgroundColor = vari.color;
            let firstImg = vari.imgs[0];
            ul.appendChild(li);
            li.addEventListener("click", () => {
                price.style.opacity = 0.5;
                setTimeout(() => {
                    price.textContent = vari.price + `$`;
                    price.style.opacity = 1;
                    price.style.transition = "all 0.5s ease";
                }, 200);
                        imgs.style.opacity = 0.5;
                        imgs.style.transition = "all 1s ease"
                    setTimeout(() => {
                        imgs.src = firstImg;
                        imgs.style.opacity = 1;
                        imgs.style.transition = "all 1s esae"
                    }, 100);
                
                
            });
        });
        listmore.appendChild(card);
    });
};
innitmore();

const quantitybox = () => {
    let quantity = 1;
    let plus = document.getElementById("pla");
    let minis = document.getElementById("min");
    let listqua = document.querySelector(".totalqua");

    plus.addEventListener("click", () => {
        quantity++;
        listqua.textContent = quantity;
    });

    minis.addEventListener("click", () => {
        if (quantity > 1) {
            quantity--;
            listqua.textContent = quantity;
        }
    });
};
quantitybox();

let det = document.querySelector(".det");
let show = document.querySelector(".det-dis");
det.addEventListener("click", () => {
    careit.classList.remove("active");
    show.classList.toggle("active");
});

let care = document.querySelector(".care");
let careit = document.querySelector(".care-det");
care.addEventListener("click", () => {
    show.classList.remove("active");
    careit.classList.toggle("active");
});

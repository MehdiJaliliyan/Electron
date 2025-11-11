// products added to swiper
// import {products} from "./database.js";

const swiperWrapper = document.querySelector(".swiper-wrapper");
products.forEach((item) => {
  swiperWrapper.innerHTML += `<div class="swiper-slide">
                            <div class="slide--img">
                                <img src="${item.src}" alt="">
                            </div>
                            <div class="slide--product-name">
                                <h6>${item.name}</h6>
                            </div>
                            <div class="slide--price--basket">
                                <div class="product-basket">
                                    <i class="fa fa-shopping-basket" id="${item.id}"></i>
                                </div>
                                <div class="product-prices">
                                    <p class="new-price">${item.newPrice} تومان</p>
                                    <p class="old-price">${item.oldPrice} تومان</p>
                                </div>
                            </div>
                        </div>`;
});

//add to basket
let basketList = [];
let removeList;

const cartBasketBTN = document.querySelectorAll(".product-basket i");
cartBasketBTN.forEach((i) => {
  i.onclick = () => {
    let obj = products.find((j) => {
      return i.id == j.id;
    });

    let isFind = false;
    isFind = basketList.some((item) => {
      return item.id == obj.id;
    });

    if (!isFind) {
      basketList.push(obj);
    }

    productAddItem();
  };
});

const productList = document.querySelector(".product-list");
const totalPrice = document.querySelector(".total-price");
const qty = document.querySelector(".qty");
let allRemove;

function productAddItem() {
  productList.innerHTML = "";
  basketList.forEach((item) => {
    productList.innerHTML += `<div class="product-banner">
                                   <div class="product-banner--delete"><i class="fa fa-remove" id="${item.id}"></i></div>
                                     <div class="product-banner--img">
                                         <img src="${item.src}" alt="pruduct">
                                     </div>
                                     <div class="product-banner--name-price">
                                         <h3>${item.name}</h3>
                                         <h4><span>${item.newPrice}</span> تومان</h4>
                                     </div>
                                 </div>`;
  });

  let total = 0;
  basketList.forEach((i) => {
    total += +i.newPrice;
  });

  let count;
  count = basketList.length;
  totalPrice.innerHTML = `<small>تعداد محصولات <span>(${count})</span></small>
                                    <h5>مجموع قیمت: <span style="font-family: Arial, Helvetica, sans-serif;"> ${total} </span>تومان</h5>`;
  qty.innerHTML = count;

  //quantification remove btn
  allRemove = document.querySelectorAll(".product-banner--delete i");
  for (let allRemoveKey in allRemove) {
    allRemove[allRemoveKey].onclick = remove();
  }
}

// remove item in the basket list
function remove() {
  allRemove.forEach((i) => {
    i.onclick = () => {
      let obj = basketList.find((j) => {
        return i.id == j.id;
      });

      let index = basketList.findIndex((item) => {
        return obj.id == item.id;
      });

      basketList.splice(index, 1);

      productAddItem();
    };
  });
}

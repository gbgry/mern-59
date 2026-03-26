let productsList = [
  {
    name: "iphone 12",
    price: 120000,
    discount: 10,
  },
  {
    name: "Samsung Galaxy25 ultra",
    price: 230000,
    discount: 7,
  },
  {
    name: "Macbook Pro M4 apple chip",
    price: 300000,
    discount: 12,
  },
];

// product discount amount
// after discount and update the product itself
// 2 loop 
// for(let i = 0; i < productsList.length; i++) {
//   let productInfo = productsList[i];
// for(let i in productsList) {
//   let productInfo = productsList[i];

for(let productInfo of productsList) {

  productInfo["discountAmount"] = (productInfo.price * productInfo.discount) / 100;
  productInfo["afterDiscount"] = productInfo.price - (productInfo.price * productInfo.discount) / 100;
}

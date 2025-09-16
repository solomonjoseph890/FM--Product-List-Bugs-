

var desserts;


async function getData() {
  const url = "data.json";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
    return result;
  } catch (error) {
    console.error(error.message);
  }
}


document.addEventListener("DOMContentLoaded", async (event) => {
  console.log("Dom Loaded")
  desserts = await getData()
  setItems(desserts)
});


function setItems(desserts){

    const container = document.querySelector(".container")

    console.log(desserts)
    console.log(typeof desserts)

    for (let i = 0; i < desserts.length; i++) {
        const dessert = desserts[i];

        const itemContainer = document.createElement("div")
        itemContainer.setAttribute("id", "item"+i)
        itemContainer.classList.add("item-container")

        //Image area
        const itemImageContainer = document.createElement("div")
        itemImageContainer.setAttribute("id", "itemImageContainer"+i)
        itemImageContainer.classList.add("item-img-container")
        itemContainer.appendChild(itemImageContainer)

        //create Image
        var img = document.createElement("img");
        img.setAttribute("src", dessert.image.desktop)
        img.classList.add("main-img")
        itemImageContainer.appendChild(img)


        const buttonCart = document.createElement("button")
        buttonCart.classList.add("cart-click")
        itemImageContainer.appendChild(buttonCart)
        buttonCart.setAttribute("id", "btnCart"+i)


        var btnImg = document.createElement("img");
        btnImg.setAttribute("src", "assets/images/icon-add-to-cart.svg")
        btnImg.classList.add("btn-img")
        buttonCart.appendChild(btnImg)

        buttonCart.innerHTML += 'Add to cart';

      buttonCart.addEventListener('click', (e) => {
          OnButtonCartClick(e, i)
        dessert.isActive = true
        console.log("the item" + i + "is Active")
        console.log(dessert.isActive)
      })

      




        const buttonAmount = document.createElement("div")
        buttonAmount.classList.add("item-amount", "hidden")
        itemImageContainer.appendChild(buttonAmount)

        // decrement button
        const decrement = document.createElement('img')
        decrement.setAttribute("src", "assets/images/icon-decrement-quantity.svg")
        decrement.classList.add('decrement')
        buttonAmount.appendChild(decrement)

        // quantity text
        const quantity = document.createElement("span")
        quantity.classList.add("quantity")
        quantity.innerText = "0"
        buttonAmount.appendChild(quantity)

        // increment button
        const increment = document.createElement('img')
        increment.setAttribute("src", "assets/images/icon-increment-quantity.svg")
        increment.classList.add('increment')
        buttonAmount.appendChild(increment)



        increment.addEventListener("click", (e)=>{
            Increase(e, i)
        })

        decrement.addEventListener("click", (e)=>{
            Decrease(e, i)
        })




        const div = document.createElement("div");
        div.classList.add("item-description-container")
        //create Text
        const name = document.createElement("h4")
        name.innerText = dessert.category;
        name.setAttribute("class", "item-name")

        const itemname = document.createElement("h4")
        itemname.setAttribute("class", "full-item-name")
        itemname.innerText = dessert.name;

        const price = document.createElement("h4")
        price.classList.add("item-price")
        price.innerText = "$"+ dessert.price;

        div.appendChild(name)
        div.appendChild(itemname)
        div.appendChild(price)

        itemContainer.appendChild(div)

        container.appendChild(itemContainer)
    }

}

function Increase(event,index) {


const orderTotal = document.querySelector(".order-total-price")
let order = parseFloat(orderTotal.innerText.replace(/[^0-9.]/g, "")) || 0;

console.log(order)
console.log(orderTotal)

    

    console.log(event)
    console.log(index)

  const totalprice = document.querySelector("#totalprice" + index)
  const normalprice = document.querySelector("#normalprice" + index)

  console.log(totalprice)
  console.log(normalprice)
  
  const checkoutAmount = document.querySelector('#checkoutamount' + index)

    event = event.target
    ButtonParent = event.parentElement

    const buttonAmount = ButtonParent.querySelector(".quantity");
    console.log(buttonAmount)
    console.log(ButtonParent)
    console.log("hello")

    let amount = parseInt(buttonAmount.innerText);
    buttonAmount.innerText = amount + 1;
    
    console.log(checkoutAmount)


    console.log("Clicked index passed in:", index);

    if (buttonAmount.innerText > 10) {
      buttonAmount.innerText = 10
    }

    if(buttonAmount.innerText > 0) {
      const imageborder = ButtonParent.parentElement

      imageborder.classList.add('active')
    }

        checkoutAmount.innerText = buttonAmount.innerText


    let a = parseFloat(checkoutAmount.innerText.replace(/[^0-9.]/g, ""));
    let price = parseFloat(normalprice.innerText.replace(/[^0-9.]/g, ""));
    let total = a * price;


    totalprice.innerText = `$${total.toFixed(2)}`;

    

  let sum = 0;
  document.querySelectorAll(".total-price").forEach(tp => {
    sum += parseFloat(tp.innerText.replace(/[^0-9.]/g, "")) || 0;
  });

  orderTotal.innerText = `$${sum.toFixed(2)}`;




    console.log(totalprice)
    console.log(checkoutAmount)
    console.log(normalprice)
    console.log(orderTotal)
    console.log(order)
        



    return buttonAmount
}

function Decrease(event,index) {


  const orderTotal = document.querySelector(".order-total-price")
  let order = parseFloat(orderTotal.innerText.replace(/[^0-9.]/g, "")) || 0;
  console.log(order)
  console.log(orderTotal)

    const checkoutAmount = document.querySelector('#checkoutamount' + index)


      const totalprice = document.querySelector("#totalprice" + index)
      const normalprice = document.querySelector("#normalprice" + index)
  
    event = event.target
    ButtonParent = event.parentElement

    const buttonAmount = ButtonParent.querySelector(".quantity");
    console.log(buttonAmount)

    let amount = parseInt(buttonAmount.innerText);
    buttonAmount.innerText = amount - 1;
    
    

    console.log("Clicked index passed in:", index);


    if (buttonAmount.innerText < 1) {
      buttonAmount.innerText = 1
    }

    if (buttonAmount.innerText < 1) {
      const imageborder = ButtonParent.parentElement

      imageborder.classList.remove('active')
    }

        checkoutAmount.innerText = buttonAmount.innerText



    let a = parseFloat(checkoutAmount.innerText.replace(/[^0-9.]/g, ""));
    let price = parseFloat(normalprice.innerText.replace(/[^0-9.]/g, ""));
    let total = a * price;
  

    totalprice.innerText = `$${total.toFixed(2)}`;

  let sum = 0;
  document.querySelectorAll(".total-price").forEach(tp => {
    sum += parseFloat(tp.innerText.replace(/[^0-9.]/g, "")) || 0;
  });

  orderTotal.innerText = `$${sum.toFixed(2)}`;


             
}

function OnButtonCartClick(event, index) {
  const buttonCart = event.target;
  const itemImageContainer = buttonCart.parentElement;
  const buttonAmount = itemImageContainer.querySelector(".item-amount");
  const quantity = itemImageContainer.querySelector(".quantity")
  console.log(quantity)
  const checkout = document.querySelector('.checkout');

  buttonCart.classList.add('hidden');
  buttonAmount.classList.remove('hidden');
  checkout.classList.remove('hidden')

  CreateCart(event, index)
  console.log(desserts);

   CreateCartItem(desserts, event,index) 

  
}

function CreateCart(event, index) {



  const buttonCart = event.currentTarget;
  const itemImageContainer = buttonCart.parentElement;
  const buttonAmount = itemImageContainer.querySelector(".item-amount");
  const quantity = buttonAmount.querySelector('.quantity')

  console.log(itemImageContainer)
  console.log(buttonAmount)
  console.log(quantity)

  quantity.innerText = 1;

  const cartdisplayimg = document.querySelector('.cart-display-img')
  const cartemptydescription = document.querySelector('.description')
  const cartitemamount = document.querySelector('.num-of-items')

  cartdisplayimg.style.display = 'none';
  cartemptydescription.style.display = 'none';
  console.log(index)

  // accumulate instead of overwrite
  let current = parseInt(cartitemamount.innerText) || 0;
  cartitemamount.innerText = current + 1;


}

function CreateCartItem(desserts, event, index) {

  


  const increment = document.querySelector(".increment")
  console.log(increment)


  const checkoutList = document.querySelector('.check-out-list')  
  console.log(checkoutList)
  event = event.currentTarget
  ButtonParent = event.parentElement  
  console.log(ButtonParent)
    
  quantity = ButtonParent.querySelector('.quantity')
  let amount = parseInt(quantity.innerText) || 0

  console.log(ButtonParent)
  


 
      const dessert = desserts[index];

      const checkoutItem = document.createElement("li")
      checkoutItem.classList.add('check-out-item-description')
      checkoutList.append(checkoutItem)

      const itemName = document.createElement("h3")
      itemName.innerText = dessert.name
      itemName.classList.add('checkout-item-name')
      checkoutItem.appendChild(itemName)

      const checkoutReceipt = document.createElement("div")
      checkoutReceipt.classList.add('checkout-receipt')
      checkoutItem.appendChild(checkoutReceipt)

      const checkoutAmount = document.createElement('h3')
      checkoutAmount.innerText = amount
      checkoutAmount.classList.add('checkout-amount')
      checkoutAmount.id = "checkoutamount" + index
      checkoutReceipt.appendChild(checkoutAmount)

      const normalprice = document.createElement('h3')
      normalprice.innerText = "$"+dessert.price
      normalprice.classList.add('normal-price')
      normalprice.id = "normalprice" + index
      checkoutReceipt.appendChild(normalprice)

      const totalprice = document.createElement('h3')
      totalprice.innerText = "$" + dessert.price
      totalprice.classList.add('total-price')
      totalprice.id = "totalprice" + index
      checkoutReceipt.appendChild(totalprice)

      const removeButton = document.createElement("i")
      removeButton.classList.add('fa-regular')
      removeButton.classList.add('fa-circle-xmark')
      removeButton.id = "removebtn"
      console.log(removeButton)
      checkoutItem.appendChild(removeButton)

      removeButton.addEventListener("click", (e)=> {
        removeBtn(e, index)
      })



      const checkoutBtn = document.querySelector('.confirm-order-button')

      checkoutBtn.addEventListener('click',()=> {


          checkoutOrder(event, index, desserts)
      })

    


      const orderTotal = document.querySelector(".order-total-price")
      let order = parseFloat(orderTotal.innerText.replace(/[^0-9.]/g, "")) || 0;

      let sum = 0;
      
      document.querySelectorAll(".total-price").forEach(tp => {
      sum += parseFloat(tp.innerText.replace(/[^0-9.]/g, "")) || 0;
      });

  orderTotal.innerText = `$${sum.toFixed(2)}`;

}

function removeBtn (event, index) {

    const totalprice = document.querySelector("#totalprice"+index)
    const orderTotal = document.querySelector('.order-total-price')

    event = event.currentTarget
    const parentElement = event.parentElement

    console.log(parentElement)

    const itemImageContainer = document.querySelector('#itemImageContainer'+index)
    console.log(itemImageContainer)

    const item = itemImageContainer.querySelector('.item-amount')
    const cart = itemImageContainer.querySelector('.cart-click')


    console.log(item)
    console.log(cart)

    item.classList.toggle("hidden")
    cart.classList.toggle("hidden")
    itemImageContainer.classList.remove('active')


    parentElement.remove();




const cartitemamount = document.querySelector('.num-of-items')



  // accumulate instead of overwrite
  let current = parseInt(cartitemamount.innerText) || 0;
  cartitemamount.innerText = current - 1;


  let order = parseFloat(orderTotal.innerText.replace(/[^0-9.]/g, "")) || 0;
  let total = parseFloat(totalprice.innerText.replace(/[^0-9.]/g, "")) || 0;

  let newsum = order-total
  orderTotal.innerText = `$${newsum.toFixed(2)}`;
}

function checkoutOrder(event, index, desserts) {


  const orderTotal = document.querySelector('.order-total-price')
  event = event.currentTarget
  console.log("hello")
  const body = document.body

  body.style.overflowY = 'hidden';

  console.log(body)

  const checkoutcover = document.createElement("div");
  checkoutcover.classList.add('checkoutcover')
  body.appendChild(checkoutcover)

  console.log(body)
  console.log("helllo")

  const receipt = document.createElement("div")
  receipt.classList.add("receipt")
  checkoutcover.appendChild(receipt)

  const checkoutimg = document.createElement('img')
  checkoutimg.setAttribute('src', "assets/images/icon-order-confirmed.svg")
  checkoutimg.classList.add('checkout-img')
  receipt.appendChild(checkoutimg)

  const orderconfirmed = document.createElement('h4')
  orderconfirmed.classList.add('title')
  orderconfirmed.innerText = "Order Confirmed"
  receipt.appendChild(orderconfirmed)

  const orderp = document.createElement('h2')
  orderp.classList.add('order-description')
  orderp.innerText = "We hope you enjoy your food"
  receipt.appendChild(orderp)


  const orderList = document.createElement("ul")
  orderList.classList.add('orderList')
  receipt.appendChild(orderList)

    console.log("hello")

    for (let index = 0; index < desserts.length; index++) {
        const dessert = desserts[index];

        console.log("hello")

        const checkoutAmount = document.querySelector('#checkoutamount'+index)
        const  itemOrderTotal = document.querySelector('#totalprice'+index)


        if(dessert.isActive == true ) {

            const orderListItem = document.createElement("li")
            orderListItem.classList.add("order-list-item")
            orderList.appendChild(orderListItem)

            const orderImg = document.createElement('img')
            orderImg.classList.add('order-img')
            orderImg.setAttribute('src', dessert.image.desktop)
            orderListItem.appendChild(orderImg)

            orderTitle = document.createElement('h3')
            orderTitle.classList.add('order-title')
            orderTitle.innerText = dessert.name
            orderListItem.appendChild(orderTitle)

            orderAmount = document.createElement('h2')
            orderAmount.classList.add('order-amount')
            orderAmount.innerText = checkoutAmount.innerText + "x"
            orderListItem.appendChild(orderAmount)

            normalprice = document.createElement('h2')
            normalprice.classList.add('order-normal-price')
            normalprice.innerText =  "$"+dessert.price
            orderListItem.appendChild(normalprice)

            totalprice = document.createElement('h2')
            totalprice.classList.add('checkout-order-total-price')
            totalprice.innerText = itemOrderTotal.innerText
            orderListItem.appendChild(totalprice)

            console.log(orderTotal.innerText)

            console.log("hello")


        }
  }


  console.log(orderTotal.innerText)


  const totalcheckoutOrder = document.createElement('div')
  totalcheckoutOrder.classList.add('total-checkout-order')
  orderList.appendChild(totalcheckoutOrder)

  const checkoutOrderTotal = document.createElement('h3')
  checkoutOrderTotal.classList.add('checkout-order-total')
  checkoutOrderTotal.innerText = "Order Total"
  totalcheckoutOrder.appendChild(checkoutOrderTotal)

  const orderTotalAmount = document.createElement('h5')
  orderTotalAmount.classList.add('order-total-amount')
  orderTotalAmount.innerText = orderTotal.innerText
  totalcheckoutOrder.appendChild(orderTotalAmount)
  


  const newOderBtn = document.createElement("button")
  newOderBtn.classList.add("new-order-button")
  newOderBtn.innerText = "Start New Order"
  receipt.appendChild(newOderBtn)

  newOderBtn.addEventListener('click', ()=> {
    location.reload()
    
  })


  
}





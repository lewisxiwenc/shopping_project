const catalog = [
  {
    name: "Kingston DDR5 FURY Beast",
    category: "Ram",
    price: 589.99,
    image: "project_images/kingston_fury_ram.jpg",
    quantity: 5,
  },
  {
    name: "G.Skill Flare X5 memory module 2 x DDR5",
    category: "Ram",
    price: 599.99,
    image: "project_images/g.skill_ddr5_ram.jpg",
    quantity: 5,
  },
  {
    name: "Corsair DDR4 Vengeance LPX Memory",
    category: "Ram",
    price: 170,
    image: "project_images/corsair_vengeance_ram.jpg",
    quantity: 5,
  },
  {
    name: "RTX 3060",
    category: "GPU",
    price: 329.99,
    image: "project_images/rtx3060.jpg",
    quantity: 5,
  },
  {
    name: "RTX 3070",
    category: "GPU",
    price: 499.99,
    image: "project_images/rtx3070.jpg",
    quantity: 5,
  },
  {
    name: "RTX 3090",
    category: "GPU",
    price: 2399,
    image: "project_images/rtx3090.jpg",
    quantity: 5,
  },
  {
    name: "RTX 4060",
    category: "GPU",
    price: 409.99,
    image: "project_images/rtx4060.jpg",
    quantity: 5,
  },
  {
    name: "RTX 4070",
    category: "GPU",
    price: 655,
    image: "project_images/rtx4070.jpg",
    quantity: 5,
  },
  {
    name: "RTX 4090",
    category: "GPU",
    price: 3499.99,
    image: "project_images/rtx4090.jpg",
    quantity: 5,
  },
  {
    name: "RTX 5050",
    category: "GPU",
    price: 399,
    image: "project_images/rtx5050.jpg",
    quantity: 5,
  },
  {
    name: "RTX 5070",
    category: "GPU",
    price: 799,
    image: "project_images/rtx5070.jpg",
    quantity: 5,
  },
  {
    name: "RX 9070 XT",
    category: "GPU",
    price: 929.99,
    image: "project_images/rx9070xt.jpg",
    quantity: 5,
  },
  {
    name: "Intel Arc B580",
    category: "GPU",
    price: 249,
    image: "project_images/b580.webp",
    quantity: 5,
  },
  {
    name: "AMD Ryzen 7 7700x",
    category: "CPU",
    price: 219,
    image: "project_images/ryzen-7-7700x.jpg",
    quantity: 5,
  },
  {
    name: "AMD Ryzen 7 7800X3D",
    category: "CPU",
    price: 347.98,
    image: "project_images/ryzen-7-7800x3d.jpg",
    quantity: 5,
  },
  {
    name: "AMD Ryzen 9 7950X3D",
    category: "CPU",
    price: 555.56,
    image: "project_images/ryzen-9-7950x3d.webp",
    quantity: 5,
  },
  {
    name: "Intel Core i7-14700F",
    category: "CPU",
    price: 329.97,
    image: "project_images/intel-i7.jpg",
    quantity: 5,
  },
  {
    name: "Intel Core i5-12400F",
    category: "CPU",
    price: 169.99,
    image: "project_images/intel-i5.webp",
    quantity: 5,
  },
  {
    name: "ASUS ROG STRIX Z890-E",
    category: "Motherboard",
    price: 299.99,
    image: "project_images/asus-rog-strix-z890-e.jpg",
    quantity: 5,
  },
  {
    name: "ASRock B550M-C",
    category: "Motherboard",
    price: 89.99,
    image: "project_images/b550m-c.webp",
    quantity: 5,
  },
  {
    name: "Gigabyte AORUS Z790 ELITE AX",
    category: "Motherboard",
    price: 189.99,
    image: "project_images/z790.jpg",
    quantity: 5,
  },
  {
    name: "ASUS PRIME X870-P WIFI AM5 ATX Motherboard",
    category: "Motherboard",
    price: 189.99,
    image: "project_images/x870-p.webp",
    quantity: 5,
  },
  {
    name: "ASUS Prime H610M-A D4-CSM Motherboard",
    category: "Motherboard",
    price: 126.99,
    image: "project_images/h610m-a.jpg",
    quantity: 5,
  },
];

const container = document.querySelector(".container");
const cartContainer = document.querySelector(".cartbox");
const totalCount = document.querySelector("#money");

const codes = ["ilovepcs", "4060isunderrated", "thisisapcpartshop"];
const discountPercentage = 0.75;

let cartTable = [];
let discountActive = false;

function updateProductQuantity(itemName, newQuantity) {
  const boxes = container.querySelectorAll(".box");
  for (const box of boxes) {
    if (box.dataset.name === itemName) {
      const qtyText = box.querySelector(".quantity");
      if (qtyText) {
        qtyText.textContent = `Quantity: ${newQuantity}`;
      }
      const addBtn = box.querySelector(".add_to_cart");
      if (addBtn) {
        addBtn.disabled = newQuantity <= 0;
      }
      break;
    }
  }
}

function addToCart(cart, item) {
  const targetItem = catalog.find((i) => i.name === item);
  if (targetItem) {
    targetItem.quantity--;
  } else {
    console.log("item not found");
  }

  const cartItem = cart.find((i) => i.name === item);
  if (cartItem) {
    cartItem.quantity++;
  } else {
    cart.push({ ...targetItem, quantity: 1 });
  }

  updateProductQuantity(targetItem.name, targetItem.quantity);
  updateCart();
  return cart;
}

function removeFromCart(cart, item) {
  const index = cart.findIndex((cartItem) => cartItem.name === item);
  if (index === -1) {
    console.log("item not found");
  }

  const targetItem = catalog.find((i) => i.name === item);
  const cartItem = cart[index];

  cartItem.quantity--;
  if (targetItem) {
    targetItem.quantity++;
  }

  if (cartItem.quantity === 0) {
    cart.splice(index, 1);
  }

  if (targetItem) {
    updateProductQuantity(targetItem.name, targetItem.quantity);
  }
  updateCart();
  return cart;
}

function updateTotal() {
  if (cartTable.length === 0) {
    totalCount.textContent = "Total: $0";
    return;
  }

  let subtotal = 0;

  cartTable.forEach((item) => {
    subtotal += item.price * item.quantity;
  });

  let finalAmount;
  if (discountActive) {
    finalAmount = subtotal * discountPercentage;
  } else {
    finalAmount = subtotal;
  }

  const rounded = Math.round(finalAmount * 100) / 100;
  totalCount.textContent = `Total: $${rounded}`;
}

function updateCart() {
  cartContainer.innerHTML = "";
  cartTable.forEach((item) => {
    cartContainer.insertAdjacentHTML(
      "beforeend",
      `
        <div class="cart_item">
          <p class="text item_info">${item.name} $${item.price} x${item.quantity}</p>
          <button class="button remove_item" data-item="${item.name}">X</button>
        </div>`,
    );
  });

  removeButtonFunctions();
  updateTotal();
}

function buttonFunctions() {
  const addButtons = document.querySelectorAll(".add_to_cart");
  addButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      addToCart(cartTable, btn.dataset.item);
    });
  });
}

function removeButtonFunctions() {
  const removeButtons = document.querySelectorAll(".remove_item");
  removeButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      removeFromCart(cartTable, btn.dataset.item);
    });
  });
}

const notification = document.querySelector(".notif");
const couponForm = document.querySelector(".form");

couponForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const input = document.querySelector("#coupon");
  const enteredCode = input.value.trim().toLowerCase();
  const valid = codes.includes(enteredCode);

  if (!discountActive && valid) {
    discountActive = true;
    notification.textContent = "25% discount applied!";
  } else if (!discountActive && !valid) {
    notification.textContent = "Invalid code!";
  } else {
    notification.textContent = "25% discount already active.";
  }
  updateTotal();
});

function injectCatalog(items) {
  container.innerHTML = "";
  items.forEach((item) => {
    container.insertAdjacentHTML(
      "beforeend",
      `
      <div class="box" data-category="${item.category}" data-name="${item.name}">
        <img class="imagebox" src="${item.image}" alt="${item.name}" />
        <div class="boxcontent">
          <h2 class="header">${item.name}</h2>
          <p class="text category">${item.category}</p>
          <p class="text quantity">Quantity: ${item.quantity}</p>
          <div class="buttondiv">
            <p class="text price">$${item.price}</p>
            <button class="button add_to_cart" data-item="${item.name}" ${item.quantity <= 0 ? "disabled" : ""}>Add to Cart</button>
          </div>
        </div>
      </div>
      `,
    );
  });
  buttonFunctions();
}

function filter(category) {
  document.querySelectorAll(".box").forEach((box) => {
    const boxCategory = box.getAttribute("data-category");
    if (boxCategory === category || category === "Reset") {
      box.style.display = "";
    } else {
      box.style.display = "none";
    }
  });
}

const filterButtons = document.querySelectorAll(".filter");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const targetCategory = btn.getAttribute("data-category");
    filter(targetCategory);
  });
});

injectCatalog(catalog);

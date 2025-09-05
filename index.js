let veg_btn=document.getElementById("veg");
let non_veg_btn=document.getElementById("non-veg")
let menuItems=document.getElementById("menuItems")

const vegMenu=[
    {name:"Veg Pizza",price:"$10",img:"assets/v-1.jpg"},
     { name: "Paneer Burger", price: "$7", img: "assets/v-2.jpg" },
    { name: "Pasta", price: "$8", img: "assets/v-3.jpg" }
];

const nonVegMenu=[
    { name: "Chicken Pizza", price: "$12", img: "assets/n-1.jpg"  },
    { name: "Mutton Burger", price: "$9", img: "assets/n-2.jpg"  },
    { name: "Fish Fry", price: "$11", img: "assets/n-3.jpg"  }
];

function displayMenu(menu){
    menuItems.innerHTML="";
    menu.forEach(item=>{
        let card=document.createElement("div");
        card.classList.add("card");
        card.innerHTML=`
        <img src="${item.img}"/>
        <h3>${item.name}</h3>
        <div class="price">${item.price}</div>
        <button>Add Cart</button>
        `;

        menuItems.appendChild(card);
    });
}

veg_btn.addEventListener('click',()=>{
    displayMenu(vegMenu);
    non_veg_btn.style.display="none";
});
non_veg_btn.addEventListener('click',()=>{
    displayMenu(nonVegMenu);
    veg_btn.style.display="none";
})


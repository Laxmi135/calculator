
let mainSection = document.getElementById("data-list-wrapper");

// pitch
let pitchTitleInput = document.getElementById("pitch-title");
let pitchImageInput = document.getElementById("pitch-image");
let pitchCategoryInput = document.getElementById("pitch-category");
let pitchfounderInput = document.getElementById("pitch-founder");
let pitchPriceInput = document.getElementById("pitch-price");
let pitchCreateBtn = document.getElementById("add-pitch");

// Update pitch
let updatePitchIdInput = document.getElementById("update-pitch-id");
let updatePitchTitleInput = document.getElementById("update-pitch-title");
let updatePitchImageInput = document.getElementById("update-pitch-image");
let updatePitchfounderInput = document.getElementById("update-pitch-founder");
let updatePitchCategoryInput = document.getElementById("update-pitch-category");
let updatePitchPriceInput = document.getElementById("update-pitch-price");
let updatePitchBtn = document.getElementById("update-pitch");

//Update price
let updatePricePitchId = document.getElementById("update-price-pitch-id");
let updatePricePitchPrice = document.getElementById("update-price-pitch-price");
let updatePricePitchPriceButton = document.getElementById("update-price-pitch");

//sort and filter
let sortAtoZBtn = document.getElementById("sort-low-to-high");
let sortZtoABtn = document.getElementById("sort-high-to-low");
let filterFood = document.getElementById("filter-Food");
let filterElectronics = document.getElementById("filter-Electronics");
let filterPersonalCare = document.getElementById("filter-Personal-Care");
let filterEducation = document.getElementById("filter-Education");

let filterFashion = document.getElementById("filter-Fashion");



//Search by title/founder

let searchBySelect = document.getElementById("search-by-select");
let searchByInput = document.getElementById("search-by-input");
let searchByButton = document.getElementById("search-by-button");

// Problem 1. List of pitches on page load [3}

let productdata = []

function Fetchdata() {
  fetch("http://localhost:3000/pitches")
    .then((res) => res.json())
    .then((data) => {
      cardList(data)
      productdata = data
    })
    .catch((err) => console.log(err))
}
Fetchdata()

function cardList(data) {
  const store = data.map((el) => Card(el.id, el.title, el.image, el.founder, el.category, el.price))
  mainSection.innerHTML = store.join("")

}

function Card(id, title, image, founder, category, price) {
  let singlecard = `
    <div class="card" data-id=${id}>
      <div class="card-img">
        <img src=${image} alt="pitch">
      </div>
      <div class="card-body">
      <h4 class="card-title">${title}</h4>
      <p class="card-founder">${founder}</p>
      <p class="card-category">${category}</p>
      <p class="card-price">${price}</p>

      <a href="#" data-id=${id} class="card-link">Edit</a>

      <button data-id=${id} class="card-button">Delete</button>
  
      </div>
    </div>
    
    `
  return singlecard
}

// #### POST PART 
pitchCreateBtn.addEventListener("click", () => {
  let product = {
    title: pitchTitleInput.value,
    price: Number(pitchPriceInput.value),
    image: pitchImageInput.value,
    category: pitchCategoryInput.value,
    founder: pitchfounderInput.value

  }
  // console.log(product)

  fetch("http://localhost:3000/pitches", {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(product)
  })
    .then((response) => response.json())
    .then((data) => {
      console.log(data)
      alert("product added successfully")

      // 👇 list ko refresh karo
      Fetchdata();
    })

    .catch((err) => {
      console.log(err)
      alert("something went wrong")
    })
})


// #### DELETE PART

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("card-button")) {

    Deleteproduct(e.target.dataset.id)

  }
})

function Deleteproduct(id) {
  fetch(`http://localhost:3000/pitches/${id}`, {
    method: "DELETE"
  })
    .then((response) => response.json())
    .then((data) => {
      console.log(data)
      alert("product deleted successfully")
    })
    .catch((err) => console.log(err))


}

// #### filer part


filterFood.addEventListener("click", () => {
  let filerdata = productdata.filter((el) => el.category === "Food")
  console.log(filerdata)
  cardList(filerdata)

})

filterElectronics.addEventListener("click", () => {
  let filerdata = productdata.filter((el) => el.category === "Electronics")
  console.log(filerdata)
  cardList(filerdata)

})

filterFashion.addEventListener("click", () => {
  let filerdata = productdata.filter((el) => el.category === "Fashion")
  console.log(filerdata)
  cardList(filerdata)

})

filterEducation.addEventListener("click", () => {
  let filerdata = productdata.filter((el) => el.category === "Education")
  console.log(filerdata)
  cardList(filerdata)

})

filterPersonalCare.addEventListener("click", () => {
  let filerdata = productdata.filter((el) => el.category === "Personal Care")
  console.log(filerdata)
  cardList(filerdata)

})



// update all fields prt


document.addEventListener("click", (e) => {

  if (e.target.classList.contains("card-link")) {
    let id = e.target.dataset.id
    populateForm(id)
  }
})
function populateForm(id) {
  fetch(`http://localhost:3000/pitches/${id}`)
    .then((response) => response.json())
    .then((data) => {
      console.log(data)
      updatePitchTitleInput.value = data.title
      updatePitchImageInput.value = data.image
      updatePitchCategoryInput.value = data.category
      updatePitchfounderInput.value = data.founder
      updatePitchPriceInput.value = data.price
      updatePitchIdInput.value = data.id

    })
    .catch((err) => console.log(err))

}
updatePitchBtn.addEventListener("click", () => {
  console.log(updatePitchPriceInput.value)
  let updateproductdata = {
    title: updatePitchTitleInput.value,
    image: updatePitchImageInput.value,
    category: updatePitchCategoryInput.value,
    price: updatePitchPriceInput.value,
    founder: updatePitchfounderInput.value,
    id: updatePitchIdInput.value
  }
  fetch(`http://localhost:3000/pitches/${updateproductdata.id}`, {
    method: "PUT",
    headers: {
      "content-type": "application/json"
    },

    body: JSON.stringify(updateproductdata)
  }).then((response) => response.json())
    .then((data) => {
      alert("product updated successfully")
    })
    .catch((err) => console.log(err))

})



//  update  price part

updatePricePitchPriceButton.addEventListener("click", () => {
  let id = updatePricePitchId.value;
  let Price = updatePricePitchPrice.value;

  fetch(`http://localhost:3000/pitches/${id}`, {
    method: "PATCH",
    headers: {
    "Content-Type": "application/json"
  },
    body: JSON.stringify({ price: Price })
    })
  .then((res) => res.json())
  .then((data) => {
    alert("Price updated successfully!");
    console.log("Updated product:", data);
    FetchData();
  })
  .catch((err) => console.log(err));
});
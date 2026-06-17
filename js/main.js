var productName = document.getElementById("productName");
var productPrice = document.getElementById("productPrice");
var productCategory = document.getElementById("productCategory");
var productDescription = document.getElementById("productDescription");
var productImage = document.getElementById("productImage");
var rowData = document.getElementById("rowData");
var searchInput = document.getElementById("search");
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");

var productList = [];
if (localStorage.getItem("productArray") != null) {
  productList = JSON.parse(localStorage.getItem("productArray"));
  displayProducts(productList);
}

function addProducts() {
  if (
    validationInput(productName) &&
    validationInput(productPrice) &&
    validationInput(productCategory) &&
    validationInput(productDescription) &&
    validationInput(productImage)
  ) {
    var product = {
      name: productName.value,
      price: productPrice.value,
      category: productCategory.value,
      description: productDescription.value,
      image: "./images/" + productImage.files[0].name,
    };

    productList.push(product);

    localStorage.setItem("productArray", JSON.stringify(productList));
    clear();
    displayProducts(productList);
  }
}

function clear() {
  productName.value = "";
  productPrice.value = "";
  productCategory.value = "";
  productDescription.value = "";
  productImage.value = "";

  productName.classList.remove("is-valid", "is-invalid");
  productPrice.classList.remove("is-valid", "is-invalid");
  productCategory.classList.remove("is-valid", "is-invalid");
  productDescription.classList.remove("is-valid", "is-invalid");
  productImage.classList.remove("is-valid", "is-invalid");
}

function deleteProduct(index) {
  productList.splice(index, 1);
  localStorage.setItem("productArray", JSON.stringify(productList));
  displayProducts(productList);
}

var newIndex;

function setFormEdit(updatindex) {
  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");

  newIndex = updatindex;
  productName.value = productList[updatindex].name;
  productPrice.value = productList[updatindex].price;
  productCategory.value = productList[updatindex].category;
  productDescription.value = productList[updatindex].description;
  productImage.src = productList[updatindex].image;
}

function updateProducts() {
  if (
    validationInput(productName) &&
    validationInput(productPrice) &&
    validationInput(productCategory) &&
    validationInput(productDescription)
  ) {
    updateBtn.classList.add("d-none");
    addBtn.classList.remove("d-none");
    productList[newIndex].name = productName.value;
    productList[newIndex].price = productPrice.value;
    productList[newIndex].category = productCategory.value;
    productList[newIndex].description = productDescription.value;
    if (productImage.files.length > 0) {
      productList[newIndex].image = "./images/" + productImage.files[0].name;
    }

    localStorage.setItem("productArray", JSON.stringify(productList));
    clear();
    displayProducts(productList);
  }
}

function searchProducts() {
  var searchIndex = searchInput.value;

  var searchResult = [];
  for (let i = 0; i < productList.length; i++) {
    if (productList[i].name.toLowerCase().includes(searchIndex.toLowerCase())) {
      searchResult.push(productList[i]);
    }
  }
  displayProducts(searchResult);
}

function validationInput(element) {
  var regex = {
    productName: /^[A-Z][a-zA-Z\s]{2,20}$/,
    productPrice: /^(100|[1-9][0-9]{2,4})$/,
    productCategory: /^(Mobile|TV|Screen|Laptop|Watch)$/i,
    productDescription: /^.{10,200}$/,
    productImage: /\.(jpg|jpeg|png|webp)$/i,
  };

  if (regex[element.id].test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");

    return true;
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    element.nextElementSibling.classList.remove("d-none");
    return false;
  }
}

function displayProducts(arr) {
  var cartona = "";
  for (var i = 0; i < arr.length; i++) {
    cartona += `
    <div class="col-md-4">
      <div class="product-card">
              <img
                src="${arr[i].image}"
                class="w-100"
                alt=""
              />
              <div class="card-body">
                <h3>${arr[i].name}</h3>

                <p class="price">${arr[i].price} EGP</p>

                <p class="text-secondary mb-2">${arr[i].category}</p>

                <p>${arr[i].description}</p>

                <div class="card-buttons">
                  <button class="edit-btn"  onclick="setFormEdit(${i})">Update</button>

                  <button class="delete-btn" onclick="deleteProduct(${i})">Delete</button>
                </div>
              </div>
            </div>
      </div>
    `;
  }
  rowData.innerHTML = cartona;
}

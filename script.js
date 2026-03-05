// categories
async function loadCate() {
  const res = await fetch(
    'https://openapi.programming-hero.com/api/categories',
  );
  const data = await res.json();
  console.log(data);
  displayCate(data.categories);
}
loadCate();
const displayCate = categories => {
  const categoryCon = document.getElementById('categories-container');
  categoryCon.innerHTML = '';

  for (let category of categories) {
    const btn = document.createElement('button');
    btn.className = 'btn btn-outline w-full space-y-3';
    btn.innerText = category.category_name;

    categoryCon.appendChild(btn);
  }
};

const loadingSpinner = document.getElementById('loading-spinner');

// trees
async function loadTree() {
  loadingSpinner.classList.remove('hidden');
  loadingSpinner.classList.add('flex');
  const res = await fetch('https://openapi.programming-hero.com/api/plants');
  const data = await res.json();
  loadingSpinner.classList.add('hidden');
  displayPlant(data.plants);
  
}

loadTree();

const displayPlant = (plants) => {
  const treesContainer = document.getElementById('treesContainer');
  treesContainer.innerHTML =" ";
  for (let plant of plants)
  {

    const plantDiv = document.createElement('div');
    plantDiv.innerHTML = `
  <figure>
    <img src="${plant.image}" alt="${plant.name}" title="${plant.name}" class="h-48 w-full object-cover"/>
  </figure>
  <div class="card-body">
    <h2 class="card-title">${plant.name}</h2>
    <p class="line-clamp-2">${plant.description}</p>
    <div class="badge badge-soft badge-success border-green-500">${plant.category}</div>
    <div class="flex justify-between">
      <h2 class="font-bold text-2xl pt-1 text-green-500">$${plant.price}</h2>
      <button class="btn btn-active btn-success text-amber-50"><i class="fa-solid fa-cart-shopping"></i>Add</button>
    </div>
  </div>
    `;
    treesContainer.appendChild(plantDiv);
  }
  
}
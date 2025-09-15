// console.log("Index is connected");
function loadCategoris() {
  // 1 - fetch the data
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    //   2 - convert promise to json
    .then((res) => res.json())

    // 3 - send data to display category
    .then((data) => displayCategoris(data.categories));
}

function loadVideos() {
  fetch("https://openapi.programming-hero.com/api/phero-tube/videos")
    .then((res) => res.json())
    .then((data) => displayAllVideos(data.videos));
}

function displayCategoris(categories) {
  // console.log(categories);
  // get the container
  const categoryContainer = document.getElementById("category_container");

  // loop operation of array of object
  for (const category of categories) {
    // create element
    console.log(category);

    const categoryDiv = document.createElement("div");
    categoryDiv.innerHTML = `
            <button class="btn btn-sm hover:bg-[#FFFFFF66] hover:text-[#2D3748]">${category.category}</button>
        `;

    // append the element
    categoryContainer.appendChild(categoryDiv);
  }
}

const displayAllVideos = (videos) => {
  const videoContainer = document.getElementById("video_container");

  videos.forEach((video) => {
    console.log(video);

    // create element
    const videoCard = document.createElement("div");
    videoCard.innerHTML = `
      <div class="card card-compact bg-base-100 shadow-xl">
        <figure>
          <img
            src="${video.thumbnail}" />
        </figure>
        <div class="card-body">
          <h2 class="card-title">${video.title}</h2>
          <p>If a dog chews shoes whose shoes does he choose?</p>
          <div class="card-actions justify-end">
            <button class="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>
    `;

    videoContainer.appendChild(videoCard);
  });
};

loadCategoris();
loadVideos();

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
            <div class="card bg-base-100">
              <figure class="relative">
                <img class="w-full h-[150px] object-cover" src="${video.thumbnail}" />
                <span
                  class="absolute bottom-2 right-2 text-white bg-black px-2 text-sm rounded"
                  >3hrs 56 min ago</span
                >
              </figure>


            <div class="flex gap-3 px-0 py-5">
              <div class="profile">
                <div class="avatar">
                  <div class="ring-primary ring-offset-base-100 w-6 rounded-full ring ring-offset-2">
                    <img src="${video.authors[0].profile_picture}"/>
                  </div>
                </div>
              </div>
              <div class="intro">
                <h2 class="text-sm font-semibold">${video.title}</h2>
                <p class="text-sm text-[#171717B2] flex gap-2 py-2">${video.authors[0].profile_name}

                  <img class="w-5 h-5" src="https://img.icons8.com/?size=96&id=98A4yZTt9abw&format=png" alt="verified">
                </p>
                <p class="text-sm text-[#171717B2]">${video.others.views} views</p>
              </div>
            </div>
        </div>
    `;

    videoContainer.appendChild(videoCard);
  });
};

loadCategoris();
loadVideos();

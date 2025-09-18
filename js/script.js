// console.log("Index is connected");
function removeActive() {
  const buttonActive = document.getElementsByClassName("active");

  for (const btn of buttonActive) {
    // console.log(buttonActive);
    btn.classList.remove("active");
  }
}

function loadCategoris() {
  // 1 - fetch the data
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    //   2 - convert promise to json
    .then((res) => res.json())

    // 3 - send data to display category
    .then((data) => displayCategoris(data.categories));
}

const videoDetails = (videoId) => {
  console.log(videoId);
  const url = `https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`;
  fetch(url)
    .then((response) => response.json())
    .then((data) => displayVideoDetails(data.video));
};

function loadVideos(searchText = "") {
  fetch(
    `https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`
  )
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("btn_all").classList.add("active");
      displayAllVideos(data.videos);
    });
}

const loadCategoryVideos = (id) => {
  const url = `https://openapi.programming-hero.com/api/phero-tube/category/${id}`;
  console.log(url);
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      const clickButton = document.getElementById(`btn-${id}`);
      // console.log(clickButton);
      clickButton.classList.add("active");

      displayAllVideos(data.category);
    });
};

const displayVideoDetails = (video) => {
  console.log(video);
  document.getElementById("video_details").showModal();
  const detailsContainer = document.getElementById("details_container");
  detailsContainer.innerHTML = `
    <div class="card bg-base-100 image-full shadow-xl">
      <figure>
        <img
          src="${video.thumbnail}"
          alt="Shoes" />
      </figure>
      <div class="card-body">
        <h2 class="card-title">${video.title}</h2>
        <p>${video.authors[0].profile_name}</p>
      </div>
    </div>
  `;
};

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
            <button id="btn-${category.category_id}" onclick="loadCategoryVideos(${category.category_id})" class="btn btn-sm hover:bg-[#FFFFFF66] hover:text-[#2D3748]">${category.category}</button>
        `;

    // append the element
    categoryContainer.appendChild(categoryDiv);
  }
}

const displayAllVideos = (videos) => {
  const videoContainer = document.getElementById("video_container");
  videoContainer.innerHTML = "";

  if (videos.length === 0) {
    videoContainer.innerHTML = `
      <div class="col-span-full flex flex-col justify-center items-center text-center py-20">
        <img src="./images/Icon.png" alt="Icon">
        <h2 class="text-2xl font-bold py-5 w-[300px] text-[#171717]">Opps!! Sorry, There is no content here</h2>
      </div>  
    `;
    return;
  }

  videos.forEach((video) => {
    console.log(video);

    // create element
    const videoCard = document.createElement("div");
    videoCard.innerHTML = `
            <div class="card bg-base-100">
              <figure class="relative">
                <img class="w-full h-[150px] object-cover" src="${
                  video.thumbnail
                }" />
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
                <p class="text-sm text-[#171717B2] flex gap-2 py-2">${
                  video.authors[0].profile_name
                }

                  ${
                    video.authors[0].verified === true
                      ? `<img class="w-5 h-5" src="https://img.icons8.com/?size=96&id=98A4yZTt9abw&format=png" alt="verified">`
                      : ``
                  }
                </p>
                <p class="text-sm text-[#171717B2]">${
                  video.others.views
                } views</p>
              </div>
            </div>
            <button onclick="videoDetails('${
              video.video_id
            }')" class="btn btn-block">Show Details</button>
        </div>
    `;

    videoContainer.appendChild(videoCard);
  });
};

document.getElementById("search_input").addEventListener("keyup", (e) => {
  const input = e.target.value;
  // console.log(input);
  loadVideos(input);
});

loadCategoris();
// loadVideos();

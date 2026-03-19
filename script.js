const input = document.getElementById("imageUrl");
const button = document.getElementById("submit");
const imageBox = document.querySelector(".images");

// ✅ tumhari API key
const API_KEY = "8V4poJ_2SuNREcHe7ycLqE6UVUIqT2E2v2AHYPj_sew";

button.addEventListener("click", () => {

    const query = input.value.trim();

    if (query === "") {
        alert("Please enter something!");
        return;
    }

    fetch(`https://api.unsplash.com/search/photos?query=${query}&per_page=6&client_id=${API_KEY}`)
    .then(res => res.json())
    .then(data => {

        console.log(data);

        imageBox.innerHTML = ""; // old images remove

        if (data.results.length === 0) {
            imageBox.innerHTML = "<p style='color:white;'>No images found 😢</p>";
            return;
        }

        data.results.forEach(item => {
            const img = document.createElement("img");
            img.src = item.urls.small;
            imageBox.appendChild(img);
        });

    })
    .catch(err => {
        console.log(err);
        alert("Error fetching images ❌");
    });

});
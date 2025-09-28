// ✅ Your OMDb API key
const apiKey = "8aa09777";

function searchMovie() {
  const movieName = document.getElementById("movieInput").value.trim();
  if (movieName === "") {
    alert("Please enter a movie name!");
    return;
  }

  // ✅ Use encodeURIComponent for movie names with spaces
  fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(movieName)}&apikey=${apiKey}`)
    .then(response => response.json())
    .then(data => {
      if (data.Response === "True") {
        document.getElementById("movie-container").innerHTML = `
          <div class="movie-card">
            <img src="${data.Poster}" alt="${data.Title}">
            <div class="movie-details">
              <h2>${data.Title} (${data.Year})</h2>
              <p><b>Genre:</b> ${data.Genre}</p>
              <p><b>IMDb:</b> ⭐ ${data.imdbRating}</p>
              <p>${data.Plot}</p>

              <!-- Review Section -->
              <div class="review-box">
                <textarea id="reviewText" placeholder="Write your review..."></textarea>
                <button onclick="submitReview('${data.Title}')">Submit Review</button>
                <div id="reviews-${data.Title}"></div>
              </div>
            </div>
          </div>
        `;

        // Load saved reviews (if any)
        loadReviews(data.Title);
      } else {
        document.getElementById("movie-container").innerHTML = 
          `<p>❌ Movie not found. Try again!</p>`;
      }
    })
    .catch(error => {
      console.error("Error fetching data:", error);
      document.getElementById("movie-container").innerHTML = 
        `<p>⚠️ Something went wrong. Please try again later.</p>`;
    });
}

// ✅ Save review to Local Storage
function submitReview(movieTitle) {
  const reviewInput = document.getElementById("reviewText");
  const review = reviewInput.value.trim();

  if (review === "") {
    alert("Please write a review before submitting!");
    return;
  }

  // Get existing reviews
  let reviews = JSON.parse(localStorage.getItem(movieTitle)) || [];
  reviews.push(review);

  // Save back to Local Storage
  localStorage.setItem(movieTitle, JSON.stringify(reviews));

  // Show updated reviews
  loadReviews(movieTitle);

  // Clear textarea
  reviewInput.value = "";
}

// ✅ Load reviews from Local Storage
function loadReviews(movieTitle) {
  const reviews = JSON.parse(localStorage.getItem(movieTitle)) || [];
  const reviewContainer = document.getElementById(`reviews-${movieTitle}`);

  if (reviews.length > 0) {
    reviewContainer.innerHTML = "<h4>Reviews:</h4>" + reviews.map(r => `<p>• ${r}</p>`).join("");
  } else {
    reviewContainer.innerHTML = "<p>No reviews yet.</p>";
  }
}



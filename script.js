// Array containing all movies
let movies = [];

// Load previously saved movies
function loadMovies() {

    const savedMovies = localStorage.getItem("movieList");

    if (savedMovies) {
        try {
            const parsedMovies = JSON.parse(savedMovies);

            if (Array.isArray(parsedMovies)) {
                movies = parsedMovies.filter(movie =>
                    movie &&
                    typeof movie.name === "string" &&
                    movie.name.trim() !== "" &&
                    Number.isFinite(Number(movie.score)) &&
                    Number(movie.score) >= 0 &&
                    Number(movie.score) <= 100
                );
            }
        } catch (error) {
            movies = [];
        }
    }

    displayMovies();
}


// Save movies to local storage
function saveMovies() {

    localStorage.setItem("movieList", JSON.stringify(movies));

}


// Display movies on the homepage
function displayMovies() {

    const movieList = document.getElementById("movie-list");

    // Clear the previous list
    movieList.innerHTML = "";

    // Sort movies from highest score to lowest score
    movies.sort((a, b) => b.score - a.score);

    // Display message if there are no movies
    if (movies.length === 0) {

        movieList.innerHTML = `
            <p class="empty-message">
                No movies added yet. Press + to get started!
            </p>
        `;

        return;
    }

    // Create a card for each movie
    movies.forEach((movie, index) => {

        const movieCard = document.createElement("div");

        movieCard.className = "movie-card";

        const movieInfo = document.createElement("div");
        movieInfo.className = "movie-info";

        const position = document.createElement("span");
        position.className = "movie-position";
        position.textContent = (index + 1) + ".";

        const name = document.createElement("span");
        name.className = "movie-name";
        name.textContent = movie.name;

        const score = document.createElement("span");
        score.className = "movie-score";
        score.textContent = movie.score + "/100";

        movieInfo.appendChild(position);
        movieInfo.appendChild(name);

        movieCard.appendChild(movieInfo);
        movieCard.appendChild(score);

        movieList.appendChild(movieCard);

    });

}


// Switch to the Add Movie page
function showAddPage() {

    document.getElementById("home-page").classList.add("hidden");

    document.getElementById("add-page").classList.remove("hidden");

    // Clear previous inputs
    document.getElementById("movie-name").value = "";
    document.getElementById("movie-score").value = "";

    document.getElementById("error-message").textContent = "";

    document.getElementById("rank-preview").textContent =
        "Enter a movie name and score to see its ranking.";

}


// Switch back to the homepage
function showHomePage() {

    document.getElementById("add-page").classList.add("hidden");

    document.getElementById("home-page").classList.remove("hidden");

    displayMovies();

}


// Calculate the ranking of a new movie
function calculateRank(score) {

    // Start at position 1
    let rank = 1;

    // Check how many existing movies have an equal or higher score
    movies.forEach(movie => {

        if (movie.score >= score) {
            rank++;
        }

    });

    return rank;

}


// Update the ranking preview
function updateRankPreview() {

    const scoreInput = document.getElementById("movie-score");

    const preview = document.getElementById("rank-preview");

    const score = Number(scoreInput.value);

    if (
        scoreInput.value === "" ||
        !Number.isFinite(score) ||
        score < 0 ||
        score > 100
    ) {

        preview.textContent =
            "Enter a valid score between 0 and 100.";

        return;
    }

    const rank = calculateRank(score);

    preview.textContent =
        "This movie will be ranked #" + rank +
        " out of " + (movies.length + 1) + " movies.";

}


// Add a movie to the leaderboard
function addMovie() {

    const nameInput = document.getElementById("movie-name");

    const scoreInput = document.getElementById("movie-score");

    const errorMessage = document.getElementById("error-message");

    const name = nameInput.value.trim();

    const score = Number(scoreInput.value);

    // Check that the movie name is not empty
    if (name === "") {

        errorMessage.textContent = "Please enter a movie name.";

        return;
    }

    // Check that the score is valid
    if (
        scoreInput.value === "" ||
        !Number.isFinite(score) ||
        score < 0 ||
        score > 100
    ) {

        errorMessage.textContent =
            "Please enter a score between 0 and 100.";

        return;
    }

    // Create a new movie object
    const newMovie = {

        name: name,

        score: score

    };

    // Add the movie to the array
    movies.push(newMovie);

    // Sort and save the updated list
    movies.sort((a, b) => b.score - a.score);

    saveMovies();

    // Return to the homepage
    showHomePage();

}


// Update ranking preview whenever the score changes
document.getElementById("movie-score").addEventListener(
    "input",
    updateRankPreview
);


// Load saved movies when the website opens
loadMovies();
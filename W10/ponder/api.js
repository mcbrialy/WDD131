

// calling an API in javascript using the fetch method
// fetch is asynchronous


getMovies();
// async and await forces function to wait until response is given from function before moving
async function getMovies() {
    const url = "https://raw.githubusercontent.com/jameswarnerbyui/static-apis/refs/heads/main/movies.json";

    const response = await fetch(url);

    console.log(response);

    const data = await response.json();

    console.log(data.movies);
    displayMovies(data.movies);
}

function displayMovies(movies) {
    const body = document.querySelector("body");

    movies.forEach(movie => {
        body.innerHTML += `
            <div>
                <h1>${movie.title}</h1>
                <img src="${movie.imgSrc}" alt="${movie.imgAlt}">
            </div>
        `;
    });
}
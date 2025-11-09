        fetch('https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=20')
            .then(response => response.json())
            .then(data => {
                const main = document.getElementById('main')
                const fragment = document.createDocumentFragment();
                data.results.forEach(movie => {
                    const card = document.createElement("div");
                    const img = document.createElement("img");
                    img.src = 'https://image.tmdb.org/t/p/w500' + movie.poster_path;
                    const title = document.createElement("h3");
                    title.textContent = movie.title;
                    const releaseDate = document.createElement("p");
                    releaseDate.textContent = "Release Date: " + movie.release_date;
                    card.appendChild(img);
                    card.appendChild(title);
                    card.appendChild(releaseDate);
                    fragment.appendChild(card);
                });
                main.appendChild(fragment);
            })

        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase();
            const movies = document.querySelectorAll('main div');
            movies.forEach(movie => {
                const title = movie.querySelector('h3').textContent.toLowerCase();
                movie.style.display = title.includes(query) ? 'block' : 'none';

            })

        });
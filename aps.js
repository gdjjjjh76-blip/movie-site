        fetch('https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=3fd2be6f0c70a2a598f084ddfb75487c&page=8')
            .then(response => response.json())
            .then(data => {
                const main = document.getElementById('main');
                const fragment = document.createDocumentFragment();
                data.results.forEach(movies => {
                    const card = document.createElement("div");
                    const img = document.createElement("img");

                    img.src = `https://image.tmdb.org/t/p/w500${movies.poster_path}`;
                    img.style.width = '200px';
                    img.style.height = '300px';
                    const title = document.createElement("h3");
                    title.textContent = movies.title;
                    title.style.color = 'aqua';
                    const releaseDate = document.createElement("p");
                    releaseDate.textContent = ` Release Date: ${movies.release_date}`;
                    releaseDate.style.color = 'white';
                    card.appendChild(img);
                    card.appendChild(title);
                    card.appendChild(releaseDate);
                    fragment.appendChild(card);
                })
                main.appendChild(fragment);

            });

        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase();
            const movies = document.querySelectorAll('main div');
            movies.forEach(movie => {
                const title = movie.querySelector('h3').textContent.toLowerCase();
                movie.style.display = title.includes(query) ? 'block' : 'none';

            });
            
        });
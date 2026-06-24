async function cariFilm(){

    const judul =
    document.getElementById("judulFilm").value;

    const hasil =
    document.getElementById("hasil");

    const apiKey = "26c81ea3";

    if(judul.trim() === ""){

        hasil.innerHTML =
        '<h2 class="error">Masukkan judul film dulu 😑</h2>';

        return;
    }

    hasil.innerHTML =
    '<h2 class="loading">🎬 Mencari film...</h2>';

    const url =
    `https://www.omdbapi.com/?apikey=${apiKey}&t=${judul}`;

    try{

        const response =
        await fetch(url);

        const data =
        await response.json();

        if(data.Response === "False"){

            hasil.innerHTML =
            '<h2 class="error">Film tidak ditemukan 😭</h2>';

            return;
        }

        hasil.innerHTML = `
        
        <div class="card">

            <img
            class="poster"
            src="${data.Poster}"
            alt="${data.Title}">

            <div class="info">

                <h2>${data.Title}</h2>

                <div class="rating">
                    ⭐ ${data.imdbRating}
                </div>

                <p>
                    <span class="label">Tahun:</span>
                    ${data.Year}
                </p>

                <p>
                    <span class="label">Genre:</span>
                    ${data.Genre}
                </p>

                <p>
                    <span class="label">Sutradara:</span>
                    ${data.Director}
                </p>

                <p>
                    <span class="label">Pemeran:</span>
                    ${data.Actors}
                </p>

                <p>
                    <span class="label">Durasi:</span>
                    ${data.Runtime}
                </p>

                <p>
                    <span class="label">Negara:</span>
                    ${data.Country}
                </p>

                <div class="plot">

                    <p class="label">
                        Sinopsis
                    </p>

                    <p>
                        ${data.Plot}
                    </p>

                </div>

            </div>

        </div>

        `;

    }catch(error){

        hasil.innerHTML =
        '<h2 class="error">Terjadi kesalahan.</h2>';

        console.log(error);

    }

}

document
.getElementById("judulFilm")
.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        cariFilm();
    }

});
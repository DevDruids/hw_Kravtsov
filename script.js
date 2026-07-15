const gallery = document.querySelector(".gallery");

fetch('https://picsum.photos/v2/list')
    .then(response => response.json())
    .then(data => {
        data.forEach(image => {
            gallery.innerHTML += `
                <div class="card">
                    <img src="${image.download_url}" alt="${image.id}  height="250" width="300"">
                    <div class='info'>
                        <p>${image.author}</p>
                         <a href="${image.download_url}" target="blank">
                            Завантажити
                        </a>
                    </div>
                </div>
            `
        })
    });
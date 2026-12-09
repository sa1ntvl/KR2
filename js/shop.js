// fetch загружает файл, а response.json() превращает JSON в массив объектов.
fetch("./data/shop.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Ошибка загрузки каталога: " + response.status);
        }
        return response.json();
    })
    .then(data => {
        document.querySelector("#node_for_insert").innerHTML = data
            .slice(0, 16)
            // map создаёт разметку для каждой игры, join объединяет её в строку.
            .map(product => `
                <li class="col">
                    <div class="card h-100">
                        <img class="card-img-top game-image" src="${product.img}" alt="Обложка игры ${product.title}" loading="lazy">
                        <div class="card-body d-flex flex-column">
                            <h3 class="h5 card-title">${product.title}</h3>
                            <p class="card-text">${product.description}</p>
                            <p class="card-text fw-bold mt-auto mb-0">${product.price} ₽</p>
                            <input type="hidden" name="vendor_code" value="${product.vendor_code || product.id}">
                            <label class="form-label mt-3" for="amount-${product.id}">Количество</label>
                            <input class="form-control" type="number" id="amount-${product.id}" name="amount" value="0" min="0" step="1" required>
                        </div>
                    </div>
                </li>
            `)
            .join("");
        document.querySelector("#shop-message").hidden = true;
    })
    .catch(error => {
        document.querySelector("#shop-message").textContent = "Не удалось загрузить каталог. Попробуйте открыть страницу позже.";
        console.error("Не удалось загрузить каталог товаров:", error);
    });

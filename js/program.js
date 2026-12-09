
fetch("./data/program.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Ошибка загрузки программы: " + response.status);
        }
        return response.json();
    })
    .then(({ program, people }) => {
        document.title = program.title;
        document.querySelector("#program-title").textContent = program.title;
        document.querySelector("#program-description").textContent = program.description;
        document.querySelector("#program-details").textContent = program.details;
        document.querySelector("#programUrl").href = program.programUrl;
        document.querySelector("#programUrl").hidden = false;

        document.querySelector("#people-list").innerHTML = people
            .map(person => `
                <div class="col">
                    <div class="card h-100">
                        <img src="${person.photo}" class="card-img-top person-image" alt="${person.alt}">
                        <div class="card-body">
                            <p class="card-subtitle text-secondary mb-2">${person.role}</p>
                            <h3 class="h5 card-title">${person.name}</h3>
                            <p class="card-text">${person.note}</p>
                            <p><a href="mailto:${person.email}">${person.email}</a></p>
                            ${person.role !== "Студент программы" && person.siteUrl ? `<p><a href="${person.siteUrl}" target="_blank" rel="noopener noreferrer">Страница участника</a></p>` : ""}
                            ${person.work1Url ? `<p><a href="${person.work1Url}" target="_blank" rel="noopener noreferrer">Контрольная работа 1</a></p>` : ""}
                            ${person.work2Url ? `<p><a href="${person.work2Url}" target="_blank" rel="noopener noreferrer">Контрольная работа 2</a></p>` : ""}
                        </div>
                    </div>
                </div>
            `)
            .join("");

        document.querySelector("#program-message").hidden = true;
    })
    .catch(error => {
        document.querySelector("#program-message").textContent = "Не удалось загрузить информацию об образовательной программе. Попробуйте открыть страницу позже.";
        console.error("Не удалось загрузить данные программы:", error);
    });

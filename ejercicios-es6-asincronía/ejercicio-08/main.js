const select = document.getElementById("character-list");
const image = document.querySelector(".character-image");

let characters = [];

async function getCharacters() {
    try {
        const res = await fetch("https://thronesapi.com/api/v2/Characters");
        characters = await res.json();

        
        characters.forEach((character, index) => {
            const option = document.createElement("option");
            option.value = index;
            option.textContent = character.fullName;
            select.appendChild(option);
        });

        
        showCharacterImage(0);

    } catch (error) {
        console.error("Error cargando personajes:", error);
    }
}

function showCharacterImage(index) {
    image.src = characters[index].imageUrl;
}


select.addEventListener("change", (e) => {
    const index = e.target.value;
    showCharacterImage(index);
});

getCharacters();
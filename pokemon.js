function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

const debouncedFetchedData = debounce(fetchData, 300);

document.addEventListener("keydown", event => {
    if(event.key === "Enter"){
        debouncedFetchedData();
    }
});

async function fetchData() {

    const loadingELement = document.getElementById("Loading");
    loadingELement.style.display = "block";
    const pokemonImage1 = document.getElementById("pokemonImage1");
    const pokemonImage2 = document.getElementById("pokemonImage2");
    const pokemonTypeElement = document.getElementById("pokemonType");
    const pokemonAbility1Element = document.getElementById("pokemonAbility1");
    const pokemonAbility2Element = document.getElementById("pokemonAbility2");
    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
  
    try{
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        if (!response.ok) {
            throw new Error(`Could not fetch data`);
        }
        const data = await response.json();

        const pokemonSpriteFront = data.sprites.front_default;
        const pokemonSpriteBack = data.sprites.back_default;

        const pokemonType = data.types[0].type.name;

        const pokemonAbility1 = data.abilities[0].ability.name;
        const pokemonAbility2 = data.abilities[1].ability.name;

        pokemonImage1.style.display = "inline-block";
        pokemonImage1.src = pokemonSpriteFront;

        pokemonImage2.style.display = "inline-block";
        pokemonImage2.src = pokemonSpriteBack;

        pokemonTypeElement.textContent = `Type: ${pokemonType}`;

        pokemonAbility1Element.textContent = `Ability 1: ${pokemonAbility1}`;
        pokemonAbility2Element.textContent = `Ability 2: ${pokemonAbility2}`;
    }
    catch(error){
        pokemonTypeElement.textContent = 'Please Input The correct Pokemon Name';
        console.error(error); 
    } finally {
        loadingELement.style.display = "none";
    }
}

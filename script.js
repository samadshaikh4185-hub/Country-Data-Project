const container = document.querySelector(".container");
const population = document.getElementById("population");
const language = document.getElementById("lang");
const poplang = document.getElementById("poplang")
console.log(countries_data);
const maxPopulation = Math.max(...countries_data.map(country=> country.population))
function displayCountries(){
    countries_data.forEach((country)=>{
        let countryRow = document.createElement("div");
        countryRow.setAttribute("class","country-row");
        let countryName = document.createElement("div");
        countryName.setAttribute("class","country-name");
        countryName.textContent=country.name;
        let bar = document.createElement("div");
        bar.setAttribute("class","bar");
        let barValue = document.createElement("div")
        barValue.setAttribute("class","bar-value");
        barValue.textContent=country.population;
        bar.appendChild(barValue);

        countryRow.appendChild(countryName);
        countryRow.appendChild(bar);
        container.appendChild(countryRow)
        let width = (country.population/maxPopulation)*100;
        bar.style.width = width+"%"
    });
}
const languageCounts={}
countries_data.forEach((country)=>{
    country.languages.forEach((lang)=>{
            languageCounts[lang]= (languageCounts[lang] || 0)+1;
    })
})
const sortedLanguages = Object.entries(languageCounts).sort((a,b)=> b[1]-a[1]);
const top10Languages = sortedLanguages.slice(0,10)

displayCountries()

const maxLanguageCount = Math.max(...top10Languages.map(lang=> lang[1]))
language.addEventListener("click",function(){
    poplang.textContent="Top 10 Languages used in the World"
    container.innerHTML="";
    console.log(top10Languages);
    top10Languages.forEach((langu)=>{
    const langRow = document.createElement("div");
    langRow.setAttribute("class","country-row");
    const langName = document.createElement("div");
    langName.textContent=langu[0]
    langName.setAttribute("class","country-name")
    const langBar = document.createElement("div");
    langBar.setAttribute("class","bar");
    const langValue = document.createElement("div")
    langValue.setAttribute("class","bar-value")
    langValue.textContent=langu[1];
    langBar.appendChild(langValue);
    langRow.appendChild(langName);
    langRow.appendChild(langBar);
    container.appendChild(langRow);
    let width = (langu[1]/maxLanguageCount)*100
    langBar.style.width = width+"%"
    })
})

population.addEventListener("click",function(){
    console.log("button clicked");
    poplang.textContent="Highest population across the World"
    countries_data.sort((a,b)=>b.population - a.population);
    container.innerHTML=""
    displayCountries()
    
});

const input = document.getElementById("input");
const search  = document.getElementById("search");

search.addEventListener("click",function(){
    container.innerHTML=""
    poplang.textContent="Single Country Data"
    const inputValue = input.value.toLocaleLowerCase().trim();
    const matchingValue = countries_data.find((country)=>{
    return country.name.toLocaleLowerCase() === inputValue
    })
    if(matchingValue){
        const countryName = document.createElement("p");
        const countryPopulation = document.createElement("p")
        const countryLanguage = document.createElement("p");
        countryName.textContent= `Country: ${matchingValue.name}`
        countryPopulation.textContent = `Population: ${matchingValue.population.toLocaleString()}`
        countryLanguage.textContent = `Languages: ${matchingValue.languages.join(", ")}`
        container.appendChild(countryName)
        container.appendChild(countryPopulation)
        container.appendChild(countryLanguage)

    }else{
        const notFound = document.createElement("p") 
        notFound.textContent="No Country Found";
        container.appendChild(notFound)
    }
})


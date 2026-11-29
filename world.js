document.addEventListener("DOMContentLoaded", () => {
    const lookupBtn = document.getElementById("lookup");
    const countryInput = document.getElementById("country");
    const resultDiv = document.getElementById("result");
    const lookupCitiesBtn = document.getElementById("lookup-cities");

    lookupBtn.addEventListener("click", (event) => {
        event.preventDefault();

        const countryQuery = countryInput.value.trim();
        const url = `world.php?country=${encodeURIComponent(countryQuery)}`;

        fetch(url)
            .then((response) => {
                if(!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.text();
            })
            .then((html) => {
                resultDiv.innerHTML = html;
            })
            .catch((error) => {
                console.error("Fetch error:", error);
                resultDiv.innerHTML = "<p>Error retrieving country data.</p>";
            });
    });
    
    lookupCitiesBtn.addEventListener("click", (event) => {
        event.preventDefault();

        const countryQuery = countryInput.value.trim();
        const url = `world.php?country=${encodeURIComponent(countryQuery)}&lookup=cities`;

        fetch(url)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.text();
            })
            .then((html) => {
                resultDiv.innerHTML = html;
            })
            .catch((error) => {
                console.error("Fetch error:", error);
                resultDiv.innerHTML = "<p>Error retrieving city data.</p>";
            });
    });
});
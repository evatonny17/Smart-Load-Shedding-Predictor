async function predict() {
    const area = document.getElementById("area").value;
    const day = document.getElementById("day").value;
    const hour = document.getElementById("hour").value;
    const temperature = document.getElementById("temperature").value;
    const demand = document.getElementById("demand").value;
    const generation = document.getElementById("generation").value;
    const previous_outage = document.getElementById("previous_outage").value;

    const url =
        `http://localhost:8000/predict?area=${area}&hour=${hour}&day=${day}&temperature=${temperature}&demand=${demand}&generation=${generation}&previous_outage=${previous_outage}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        const resultBox = document.getElementById("result");

        if (data.load_shedding === 1) {
            resultBox.style.background = "#fee2e2";
            resultBox.style.color = "#991b1b";

            resultBox.innerHTML = `
                &#9888; <strong>High chance of load shedding</strong><br>
                Probability: ${data.probability}%
            `;
        } else {
            resultBox.style.background = "#dcfce7";
            resultBox.style.color = "#166534";

            resultBox.innerHTML = `
                &#9989; <strong>Low chance of load shedding</strong><br>
                Probability: ${data.probability}%
            `;
        }
    } catch (error) {
        document.getElementById("result").innerHTML =
            "❌ Error connecting to prediction server";
        console.error(error);
    }
}
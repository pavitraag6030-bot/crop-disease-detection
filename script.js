document.addEventListener("DOMContentLoaded", function () {

    const button = document.getElementById("checkButton");

    button.addEventListener("click", checkCrop);

    function checkCrop() {

        const name = document.getElementById("name").value.trim();
        const village = document.getElementById("village").value.trim();
        const crop = document.getElementById("crop").value;
        const problem = document.getElementById("problem").value;

        if (!name || !village || !crop || !problem) {
            alert("Please fill all the details!");
            return;
        }

        let guidance = "";

        switch (problem) {

            case "Yellow Leaves":
                guidance = "Check soil nutrients, watering and plant health.";
                break;

            case "Leaf Spots":
                guidance = "Inspect affected leaves. Leaf spots may have fungal or bacterial causes.";
                break;

            case "Wilting":
                guidance = "Check soil moisture, drainage and plant roots.";
                break;

            case "Leaf Curling":
                guidance = "Inspect the crop for pests, diseases and environmental stress.";
                break;

            case "No Visible Symptoms":
                guidance = "Continue regular crop monitoring and good farming practices.";
                break;
        }

        const result = document.getElementById("result");

        result.style.display = "block";

        result.innerHTML = `
            <h2>🌱 Farmer Report</h2>
            <p><b>Farmer:</b> ${escapeHTML(name)}</p>
            <p><b>Village:</b> ${escapeHTML(village)}</p>
            <p><b>Crop:</b> ${escapeHTML(crop)}</p>
            <p><b>Problem:</b> ${escapeHTML(problem)}</p>
            <hr>
            <h3>Crop Guidance</h3>
            <p>${guidance}</p>
            <p><b>Note:</b> General guidance only, not a confirmed diagnosis.</p>
        `;
    }

    function escapeHTML(value) {
        return value.replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });
    }

});
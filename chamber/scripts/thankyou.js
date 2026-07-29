// ===========================================
// THANK YOU PAGE
// ===========================================

const params = new URLSearchParams(window.location.search);

document.querySelector("#firstname").textContent =
    params.get("firstName") || "N/A";

document.querySelector("#lastname").textContent =
    params.get("lastName") || "N/A";

document.querySelector("#email").textContent =
    params.get("email") || "N/A";

document.querySelector("#phone").textContent =
    params.get("phone") || "N/A";

document.querySelector("#organization").textContent =
    params.get("organization") || "N/A";

const submitted = params.get("timestamp");

if (submitted) {

    const date = new Date(submitted);

    document.querySelector("#timestamp").textContent =
        date.toLocaleString();

} else {

    document.querySelector("#timestamp").textContent = "N/A";

}
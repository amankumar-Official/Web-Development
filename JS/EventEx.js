let modeButton = document.querySelector("#btn")
let body = document.querySelector("body")
let currMode = "Light";

modeButton.addEventListener("click", () => {
    if (currMode === "Light") {
        currMode = "Dark"
        body.classList.add("Dark")
        body.classList.remove("Light")
    }
    else {
        currMode = "Light"
        currMode = "Light"
        body.classList.add("Light")
        body.classList.remove("Dark")
    }
    console.log(currMode);
});  
let cpc = document.getElementById("cpc");
let schc = document.getElementById("schc");

let buttonIds = ["button1", "button2", "button3", "button4"];

function ChangeBackgroundColor(color) {
    cpc.style.backgroundColor = color;
    schc.textContent = color;

}

for(let id of buttonIds){
    let button = document.getElementById(id);
    button.onclick  = function() {
        let hexColor = button.textContent.trim();
        ChangeBackgroundColor(hexColor);
    };
}
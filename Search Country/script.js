const input_field = document.getElementById("seatch-field");
const submit_btn = document.getElementById("submit-btn");

const msg_box = document.getElementById("msg");
const msg_txt = document.getElementById("msg-txt");

const page_body = document.querySelector("body");
const apply_btn = document.querySelector("#apply-btn");
const reset_btn = document.querySelector("#reset-btn");

const style = document.createElement("style");

function handleSubmit() {
    const input_value = input_field.value;
    
    switch(input_value) {
        case "Nigeria":
            msg_box.classList.add("success");
            msg_txt.innerHTML = "So you be Nigerian, Bat guy...";


            setTimeout(() => {
                msg_box.classList.remove("success");
            }, 3000)
            break;

        case "India":
            console.log(input_value);
            msg_box.classList.add("success");
            msg_txt.innerHTML = "So you be Indian, Bat guy...";


            setTimeout(() => {
                msg_box.classList.remove("success");
            }, 3000)
            break;

        case "Colombia":
            console.log(input_value);
            msg_box.classList.add("success");
            msg_txt.innerHTML = "So you are from that country. Weldone";


            setTimeout(() => {
                msg_box.classList.remove("success");
            }, 3000)
            break;

        default:
            msg_box.classList.add("error");
            msg_txt.innerHTML = "Where you from, cause i can't find it.";

            setTimeout(() => {
                msg_box.classList.remove("error");
            }, 3000);
    }
}

submit_btn.addEventListener("click", handleSubmit);
apply_btn.addEventListener("click", addStyle);
reset_btn.addEventListener("click", removeStyle);

function addStyle() {
    // page_body.style.margin = 0;
    // page_body.style.padding = 0;
    // page_body.style.boxSizing = "border-box";
    style.innerHTML =
        `* {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }`
    
    document.head.appendChild(style);
    console.log("applied");
}

function removeStyle() {
    // window.location.reload();
    style.remove();
    console.log("removed")
}
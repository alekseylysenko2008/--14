//1

const field = document.getElementById("field");
const ball = document.getElementById("ball");

field.addEventListener("click", (e) => {

    const size = 100;

    let x = e.offsetX - size / 2;
    let y = e.offsetY - size / 2;

    x = Math.max(0, Math.min(x, field.clientWidth - size));
    y = Math.max(0, Math.min(y, field.clientHeight - size));

    ball.style.left = x + "px";
    ball.style.top = y + "px";
});

//2

const nameInput = document.getElementById("nameInput");
const nameMessage = document.getElementById("nameMessage");

nameInput.addEventListener("input", () => {

    nameInput.value = nameInput.value.replace(/[^A-Za-zА-Яа-яІіЇїЄє\s]/g, "");

    if(nameInput.value.length < 3 || nameInput.value.length > 20){
        nameMessage.textContent =
        "Ім'я повинно містити від 3 до 20 символів";
    }
    else{
        nameMessage.textContent = "OK";
    }
});

//3

const titles = document.querySelectorAll(".accordion-title");

titles.forEach(title => {

    title.addEventListener("click", () => {

        const contents =
        document.querySelectorAll(".accordion-content");

        contents.forEach(c => c.style.display = "none");

        title.nextElementSibling.style.display = "block";
    });

});

//4

const article = document.getElementById("articleContainer");
const topBtn = document.getElementById("topBtn");

article.addEventListener("scroll", () => {

    if(article.scrollTop > 100){
        topBtn.style.display = "block";
    }
    else{
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    article.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

//5

const textBlock = document.getElementById("textBlock");

const text1 =
"Lorem ipsum dolor sit amet consectetur adipisicing elit.";

const text2 =
"Текст було змінено за допомогою Ctrl + E та Ctrl + S.";

document.addEventListener("keydown", (e) => {

    if(e.ctrlKey && e.key === "e"){

        e.preventDefault();

        textBlock.contentEditable = true;
        textBlock.focus();
    }

    if(e.ctrlKey && e.key === "s"){

        e.preventDefault();

        textBlock.contentEditable = false;
    }

});

document.addEventListener("keydown", (e)=>{

    if(e.ctrlKey && e.key === "1"){
        textBlock.textContent = text1;
    }

    if(e.ctrlKey && e.key === "2"){
        textBlock.textContent = text2;
    }

});

//6

const cells = document.querySelectorAll("td");

cells.forEach(cell => {

    cell.addEventListener("mouseenter", () => {
        cell.style.backgroundColor = "orange";
    });

    cell.addEventListener("mouseleave", () => {
        cell.style.backgroundColor = "";
    });

});

//7

const countries = [
    "Ukraine",
    "Poland",
    "Germany",
    "France",
    "Canada",
    "Cambodia",
    "Cape Verde",
    "China",
    "Japan",
    "Italy"
];

const countryInput =
document.getElementById("countryInput");

const suggestions =
document.getElementById("suggestions");

countryInput.addEventListener("input", () => {

    const value =
    countryInput.value.toLowerCase();

    suggestions.innerHTML = "";

    if(value === "") return;

    const result = countries.filter(country =>
        country.toLowerCase().startsWith(value)
    );

    result.forEach(country => {

        const div = document.createElement("div");

        div.className = "suggestion";
        div.textContent = country;

        div.addEventListener("click", () => {
            countryInput.value = country;
            suggestions.innerHTML = "";
        });

        suggestions.appendChild(div);

    });

});
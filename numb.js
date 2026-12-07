document.body.style.backgroundColor = "black";

let timerInterval;
let timerMax = 50;
let timerReduction = 0.95;
let mult = 1;
const character = document.getElementById("character");

tim = 1000
timer = 100
n = 0
k = 0
c = 0
a = 0
o = 0
hold = ""
guess = 0
answer = 0
factor = 0
multiplier = 0
charisma = 0
count = 0
number1 = 0
number2 = 0
name = 0
check = 0
no = 0
score = 0
highscore = 0
combo = 0
maxcombo = 0
speed = 1
allow = 5

function Anispeed(value) {
    speed = value;
    character.style.setProperty(
        "--animation-speed",
        speed + "s"
    );}
function Start() {
    if (a == 0){
        Anispeed(50)
        score = 0;
        combo = 0;
        timerMax = 50;
        mult = 1
        timer = timerMax;
        no = 1;
        check = 1;

        character.classList.remove("playing");
        void character.offsetWidth;
        character.classList.add("playing");

        document.getElementById("Multiplier").textContent = mult;
        document.getElementById("Score").textContent = score;
        document.getElementById("Combo").textContent = combo;
        document.getElementById("M").textContent = timer;

        clearInterval(timerInterval);

        timerInterval = setInterval(function() {
            if (check == 1) {
                timer--;
                document.getElementById("M").textContent = timer;
                timeout();
            }
        }, 1000);
        randomrandom();}
    else {
        document.getElementById("judge").textContent = "Finish your game!";
    }
}

function randomrandomtest() {
    if (no == 0){
        check = 1
        o = 1
        a = 1
        dancebaby();
        randomrandom();
    }
    else {
        document.getElementById("judge").textContent =
            "Finish game first!";
    }
}
function randomizehardtest() {
    if (no == 0){
        check = 1
        o = 1
        a = 1
        dancebaby();
        randomizehard();
    }
    else {
        document.getElementById("judge").textContent =
            "Finish game first!";
    }
}
function randomizemediumtest() {
    if (no == 0){
        check = 1
        o = 1
        a = 1
        dancebaby();
        randomizemedium();
    }
    else {
        document.getElementById("judge").textContent =
            "Finish game first!";
    }
}
function randomizesimpletest() {
    if (no == 0){
        check = 1
        o = 1
        a = 1
        dancebaby();
        randomizesimple();
    }
    else {
        document.getElementById("judge").textContent =
            "Finish game first!";
    }
}
function Off() {
    document.getElementById("M").textContent =
            "X";
    document.getElementById("number1").textContent =
            "X";
    document.getElementById("factor").textContent =
            "X";
    document.getElementById("number2").textContent =
            "X";
}
function dancebaby() {
    if (a == 1) {
        character.classList.remove("playing");
            void character.offsetWidth;
        character2.classList.add("looping");
    }
    else {
        character.classList.remove("playing");
            void character.offsetWidth;
        character2.classList.remove("looping");
    }
}

function randomrandom() {
    if (check == 1){
        charisma = Math.floor(Math.random() * 10);
        if (charisma === 0 || charisma === 1){
        randomizehard();
        }
        else if (charisma === 2 || charisma === 3 || charisma === 4){
        randomizemedium();
        } 
        else if (charisma === 5 || charisma === 6 || charisma === 7 || charisma === 8 || charisma === 9){
        randomizesimple();
        } 
    }
}

function randomizehard() {
    if (check == 1){
        number1 = Math.floor(Math.random() * 4) + 2;
        number2 = Math.floor(Math.random() * 5);
        factor = Math.floor(Math.random() * 2) + 3;

        Numberone();
        Numbertwo();
        Factor();}}
function randomizemedium() {
    if (check == 1){
        number1 = Math.floor(Math.random() * 50);
        number2 = Math.floor(Math.random() * 10);
        factor = Math.floor(Math.random() * 1) + 2;

        Numberone();
        Numbertwo();
        Factor();}}
function randomizesimple() {
    if (check == 1){
        number1 = Math.floor(Math.random() * 200);
        number2 = Math.floor(Math.random() * 200);
        factor = Math.floor(Math.random() * 2);

        Numberone();
        Numbertwo();
        Factor();}}

function Factor() {
    if (factor === 1){
        document.getElementById("factor").textContent =
            "+";
        answer = number1 + number2}
    else if (factor === 0){
        document.getElementById("factor").textContent =
            "-";
        answer = number1 - number2}
    else if (factor === 2){
        document.getElementById("factor").textContent =
            "x";
        answer = number1 * number2}
    else if (factor === 3){
        document.getElementById("factor").textContent = "/";
        number2 = Math.random() < 0.5 ? 2 : 4;
        Numbertwo();
        answer = number1 / number2}
    else if (factor === 4){
        document.getElementById("factor").textContent = "^";
        number2 = Math.random() < 0.5 ? 2 : 4;
        Numbertwo();
        answer = number1 ** number2}
}


function Numberone() {
    document.getElementById("number1").textContent =
        number1;
}

function Numbertwo() {
    document.getElementById("number2").textContent =
        number2;
}

function negative() {
    allow = 5
    let name = Number(document.getElementById("username").value);
    Judgment1(name);
}
function zero() {n = 0
    showFart(n)}
function one() {n = 1
    showFart(n)}
function two() {n = 2
    showFart(n)}
function three() {n = 3
    showFart(n)}
function four() {n = 4
    showFart(n)}
function five() {n = 5
    showFart(n)}
function six() {n = 6
    showFart(n)}
function seven() {n = 7
    showFart(n)}
function eight() {n = 8
    showFart(n)}
function nine() {n = 9
    showFart(n)}
function minus() {n = "-"
    showFart(n)}
function point() {n = "."
    showFart(n)}

function showFart(n) {
    allow -= 1
    if (allow >= 0){
        name = hold + n
        hold = name
        document.getElementById("N").textContent =
            name;}
}
function negative2() {
    allow = 5
    name = hold
    Judgment1(name);
}

function Judgment1(name) {
    if (check == 1){    
        if (name == answer){
            document.getElementById("judge").textContent =
                "X";
            character3.classList.remove("playing");
            void character3.offsetWidth;
            character3.classList.add("playing");
            timerMax = Math.ceil(timerMax * timerReduction);
            timer = timerMax;
            mult = Math.ceil(mult / timerReduction * 10);
            mult /= 10
            document.getElementById("M").textContent =
                Math.ceil(timer);
            document.getElementById("Multiplier").textContent =
                mult;
            score += 1
            combo += 1
            Anispeed(timerMax)
            character.classList.remove("playing");
            void character.offsetWidth;
            character.classList.add("playing");
            if (a == 1){
                mult = 0
                document.getElementById("Multiplier").textContent = mult;
                combo = 0
                score = 0
                a = 0
                dancebaby();
                check = 0
                timer = timerMax;}
            if (o == 1){
                o -= 1
                Off();}
            document.getElementById("Score").textContent =
                score;
            document.getElementById("Combo").textContent =
                combo;
                randomrandom();}
        else if (name != answer){
            //timer -= 5

            character4.classList.remove("playing");
            void character4.offsetWidth;
            character4.classList.add("playing");
            if (a == 1){
                timer = "X";
            }
            //document.getElementById("M").textContent = timer;
            if (combo > maxcombo)
                maxcombo = combo;

            document.getElementById("Maxcombo").textContent = maxcombo;

            combo = 0;

            document.getElementById("Combo").textContent = combo;

            timeout();
}
    }
    hold = ""
    document.getElementById("N").textContent =
        "Empty"; 
    document.getElementById("username").value =
        "";
}

function timeout() {
    if (timer <= 0) {
        clearInterval(timerInterval);
        timer = 0;
        check = 0;
        no = 0;
        Off();
        document.getElementById("judge").textContent = "Loser!";
        alert("You suck!");
        if (score > highscore) {
            highscore = score;
            document.getElementById("Highscore").textContent = highscore;
        }
    }
}
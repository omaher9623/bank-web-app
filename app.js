let users = {
    om: { password: "1234", balance: 5000, history: [] },
    ravi: { password: "1111", balance: 8000, history: [] }
};

let currentUser = null;

/* ---------------- LOGIN ---------------- */
function login(){
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if(users[u] && users[u].password === p){
        currentUser = u;

        document.getElementById("loginBox").style.display = "none";
        document.getElementById("dashboard").style.display = "block";

        update();
        loadHistory();
        updateChart();
    } else {
        alert("Wrong username or password ❌");
    }
}

/* ---------------- UPDATE BALANCE ---------------- */
function update(){
    document.getElementById("balance").innerText = users[currentUser].balance;
}

/* ---------------- DEPOSIT ---------------- */
function deposit(){
    let amt = Number(document.getElementById("amount").value);

    if(amt > 0){
        users[currentUser].balance += amt;
        users[currentUser].history.push("Deposited ₹" + amt);

        balanceHistory.push(users[currentUser].balance);

        update();
        loadHistory();
        updateChart();
    }
}

/* ---------------- WITHDRAW ---------------- */
function withdraw(){
    let amt = Number(document.getElementById("amount").value);

    if(amt > 0 && amt <= users[currentUser].balance){
        users[currentUser].balance -= amt;
        users[currentUser].history.push("Withdraw ₹" + amt);

        balanceHistory.push(users[currentUser].balance);

        update();
        loadHistory();
        updateChart();
    } else {
        alert("Invalid amount ❌");
    }
}

/* ---------------- HISTORY ---------------- */
function loadHistory(){
    let box = document.getElementById("history");
    box.innerHTML = "";

    users[currentUser].history.forEach(item => {
        let div = document.createElement("div");
        div.className = "tx";
        div.innerText = item;
        box.prepend(div);
    });
}

/* ---------------- LOGOUT ---------------- */
function logout(){
    currentUser = null;

    document.getElementById("loginBox").style.display = "block";
    document.getElementById("dashboard").style.display = "none";
}

/* ---------------- ATM FUNCTIONS ---------------- */
function openATM(){
    document.getElementById("atmScreen").style.display = "block";
}

function insertCard(){
    document.getElementById("atmCard").style.opacity = "0";

    setTimeout(() => {
        document.getElementById("atmCard").style.display = "none";
        document.getElementById("atmPinBox").style.display = "block";
    }, 300);
}

function checkATMpin(){
    let pin = document.getElementById("atmPin").value;

    if(pin === "1234"){
        document.getElementById("atmPinBox").style.opacity = "0";

        setTimeout(() => {
            document.getElementById("atmPinBox").style.display = "none";
            document.getElementById("atmMenu").style.display = "block";
        }, 300);

    } else {
        alert("Wrong PIN ❌");
    }
}

function showATMBalance(){
    document.getElementById("atmBalance").innerText = users[currentUser].balance;
}

function closeATM(){
    document.getElementById("atmScreen").style.display = "none";

    document.getElementById("atmCard").style.display = "block";
    document.getElementById("atmPinBox").style.display = "none";
    document.getElementById("atmMenu").style.display = "none";
}

/* ---------------- GRAPH ---------------- */
let chart;
let balanceHistory = [5000];

function updateChart(){
    let ctx = document.getElementById("myChart").getContext("2d");

    if(chart){
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: balanceHistory.map((_, i) => i + 1),
            datasets: [{
                label: "Balance",
                data: balanceHistory,
                borderColor: "#a855f7",
                fill: false,
                tension: 0.3
            }]
        }
    });
}

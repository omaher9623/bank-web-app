// ================= FIREBASE (FINAL WORKING CONFIG) =================
const firebaseConfig = {
  apiKey: "AIzaSyAZdOyDvMhtKprkHg7R03gohSLjP3glVH4",
  authDomain: "bank-web-app-44771.firebaseapp.com",
  projectId: "bank-web-app-44771",
  storageBucket: "bank-web-app-44771.appspot.com",
  messagingSenderId: "527801763479",
  appId: "1:527801763479:web:985681fc76cc1f133dcbd2"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// ================= APP STATE =================
let currentUser = null;
let balance = 5000;
let history = [];
let chart;

// ================= LOGIN =================
function login(){
    let email = document.getElementById("user").value;
    let password = document.getElementById("pass").value;

    auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
        currentUser = userCredential.user.email;
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
        update();
        loadHistory();
        updateChart();
        alert("Login Success ✅");
    })
    .catch(err => alert("Login Failed ❌ " + err.message));
}

// ================= UPDATE =================
function update(){
    document.getElementById("balance").innerText = balance;
}

// ================= DEPOSIT =================
function deposit(){
    let amt = Number(document.getElementById("amount").value);
    if(amt > 0){
        balance += amt;
        history.push("Deposited ₹" + amt);
        update();
        loadHistory();
        updateChart();
    }
}

// ================= WITHDRAW =================
function withdraw(){
    let amt = Number(document.getElementById("amount").value);
    if(amt > 0 && amt <= balance){
        balance -= amt;
        history.push("Withdraw ₹" + amt);
        update();
        loadHistory();
        updateChart();
    } else {
        alert("Invalid amount ❌");
    }
}

// ================= HISTORY =================
function loadHistory(){
    let box = document.getElementById("history");
    box.innerHTML = "";
    history.forEach(item => {
        let div = document.createElement("div");
        div.className = "tx";
        div.innerText = item;
        box.prepend(div);
    });
}

// ================= LOGOUT =================
function logout(){
    currentUser = null;
    document.getElementById("loginBox").style.display = "block";
    document.getElementById("dashboard").style.display = "none";
}

// ================= ATM =================
function openATM(){ document.getElementById("atmScreen").style.display = "block"; }
function insertCard(){
    document.getElementById("atmCard").style.display = "none";
    document.getElementById("atmPinBox").style.display = "block";
}
function checkATMpin(){
    let pin = document.getElementById("atmPin").value;
    if(pin === "1234"){
        document.getElementById("atmPinBox").style.display = "none";
        document.getElementById("atmMenu").style.display = "block";
    } else alert("Wrong PIN ❌");
}
function showATMBalance(){ document.getElementById("atmBalance").innerText = balance; }
function closeATM(){ document.getElementById("atmScreen").style.display = "none"; }

// ================= GRAPH =================
function updateChart(){
    let ctx = document.getElementById("myChart").getContext("2d");
    if(chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: history.map((_, i) => i + 1),
            datasets: [{
                label: "Balance",
                data: history.map(() => balance),
                borderColor: "#a855f7",
                tension: 0.3
            }]
        }
    });
}
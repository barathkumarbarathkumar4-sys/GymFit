// Membership data
const memberships = [
  { name: "Basic Plan", duration: "1 Month", price: "$20" },
  { name: "Standard Plan", duration: "3 Months", price: "$50" },
  { name: "Premium Plan", duration: "6 Months", price: "$90" }
];

// Render memberships
function renderMemberships() {
  const container = document.getElementById("membershipList");
  container.innerHTML = "";
  memberships.forEach(plan => {
    const card = document.createElement("div");
    card.classList.add("membership-card");
    card.innerHTML = `
      <h3>${plan.name}</h3>
      <p>Duration: ${plan.duration}</p>
      <p>Price: ${plan.price}</p>
      <button onclick="applyMembership('${plan.name}')">Apply</button>`;
    container.appendChild(card);
  });
}

// Apply membership → go to payment
function applyMembership(planName){
  const user = localStorage.getItem("loggedInUser");
  if(!user){ openModal(); return; }
  localStorage.setItem("selectedPlan", planName);
  document.getElementById("paymentPlan").innerText = "Pay for: " + planName;
  showSection("payment");
}

// Pay now
function payNow(){
  const user = localStorage.getItem("loggedInUser");
  const plan = localStorage.getItem("selectedPlan");
  if(!user || !plan){ alert("Error. Try again."); return; }
  localStorage.setItem(user + "_membership", plan);
  alert("Payment successful for " + plan);
  showSubscribedPlan();
  showSection("home");
}

// Show subscribed plan
function showSubscribedPlan(){
  const user = localStorage.getItem("loggedInUser");
  if(!user) return;
  const plan = localStorage.getItem(user + "_membership");
  const box = document.getElementById("subscribedPlanBox");
  const text = document.getElementById("subscribedPlanText");
  if(plan){ box.style.display="block"; text.innerText="You are subscribed to: " + plan; }
  else { box.style.display="none"; }
}

// ---------------- AUTH ----------------
const modal = document.getElementById("loginModal");
function openModal(){ modal.style.display="flex"; }
function closeModal(){ modal.style.display="none"; document.getElementById("loginError").innerText=""; }

function switchToRegister(){
  document.getElementById("modalTitle").innerText="Register";
  document.getElementById("authBtn").setAttribute("onclick","register()");
  document.getElementById("authBtn").innerText="Register";
  document.getElementById("toggleAuth").innerHTML=`Already have an account? <a href="#" onclick="switchToLogin()">Login here</a>`;
}
function switchToLogin(){
  document.getElementById("modalTitle").innerText="Login";
  document.getElementById("authBtn").setAttribute("onclick","login()");
  document.getElementById("authBtn").innerText="Login";
  document.getElementById("toggleAuth").innerHTML=`Don't have an account? <a href="#" onclick="switchToRegister()">Register here</a>`;
}

function register(){
  let user=document.getElementById("username").value;
  let pass=document.getElementById("password").value;
  if(!user||!pass){ document.getElementById("loginError").innerText="Fill all fields"; return; }
  if(localStorage.getItem(user)){ document.getElementById("loginError").innerText="User already exists"; return; }
  localStorage.setItem(user,pass);
  alert("Registered successfully, please login.");
  switchToLogin();
}
function login(){
  let user=document.getElementById("username").value;
  let pass=document.getElementById("password").value;
  const stored=localStorage.getItem(user);
  if(stored && stored===pass){
    localStorage.setItem("loggedInUser",user);
    closeModal();
    updateUI();
  } else {
    document.getElementById("loginError").innerText="Invalid username or password";
  }
}
function logout(){ localStorage.removeItem("loggedInUser"); updateUI(); }

// ---------------- PLAN SUGGESTION ----------------
function suggestPlan(){
  const age = document.getElementById("age").value;
  const weight = document.getElementById("weight").value;
  const height = document.getElementById("height").value;
  const goal = document.getElementById("goal").value;
  const resultDiv = document.getElementById("planResult");

  let dietPlan = "";
  let workoutPlan = "";

  if(goal === "weight loss"){
    dietPlan = "Low-carb meals, high protein, lots of veggies.";
    workoutPlan = "Cardio (running, cycling) + light strength training 5x/week.";
  } else if(goal === "muscle gain"){
    dietPlan = "High-protein meals, balanced carbs, calorie surplus.";
    workoutPlan = "Heavy weight training 4–5x/week + progressive overload.";
  } else if(goal === "endurance"){
    dietPlan = "Balanced meals, more complex carbs, proper hydration.";
    workoutPlan = "Long-distance running/cycling/swimming 4–6x/week.";
  }

  resultDiv.innerHTML = `
    <div class="plan-box">
      <h3>Diet Plan</h3>
      <p>${dietPlan}</p>
    </div>
    <div class="plan-box">
      <h3>Workout Plan</h3>
      <p>${workoutPlan}</p>
    </div>
  `;
}


// ---------------- SECTIONS ----------------
function showSection(id){
  document.querySelectorAll(".section").forEach(sec=>sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function updateUI(){
  const user=localStorage.getItem("loggedInUser");
  document.getElementById("loginBtn").style.display=user?"none":"block";
  document.getElementById("logoutBtn").style.display=user?"block":"none";
  showSubscribedPlan();
}

// Init
renderMemberships();
updateUI();

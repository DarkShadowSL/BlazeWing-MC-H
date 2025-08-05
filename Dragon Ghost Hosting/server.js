const express = require("express");
const app = express();
const stripe = require("stripe")("sk_test_YOUR_SECRET_KEY"); // Replace this

app.use(express.static("public"));
app.use(express.json());

app.post("/create-checkout-session", async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [{
      price_data: {
        currency: 'usd',
        product_data: {
          name: 'Wraith Hosting Plan',
          description: '16GB RAM, Unlimited Slots',
        },
        unit_amount: 2999,
      },
      quantity: 1,
    }],
    mode: 'subscription',
    success_url: 'http://localhost:5500/success.html',
    cancel_url: 'http://localhost:5500/cancel.html',
  });

  res.json({ id: session.id });
});

app.listen(4242, () => console.log("Server running on http://localhost:4242"));
paypal.Buttons({ /* config */ }).render('#paypal-button-container');
function toggleProfileMenu() {
  const dropdown = document.getElementById("profileDropdown");
  dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
}

function logoutUser() {
  firebase.auth().signOut().then(() => {
    window.location.href = "index.html"; // redirect to home after logout
  }).catch((error) => {
    console.error("Logout error:", error);
  });
}
<script type="module">
  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-app.js";
  import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-auth.js";

  const firebaseConfig = {
    apiKey: "AIzaSyDrmkHrwzA6tLtuVRbRR8TeqgCTDMDHeuc",
    authDomain: "dragon-ghost-hosting.firebaseapp.com",
    projectId: "dragon-ghost-hosting",
    appId: "1:1014319371596:web:1c8455b5b211bdea87ebe9"
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  onAuthStateChanged(auth, (user) => {
    if (user) {
      document.getElementById("guestButtons").style.display = "none";
      document.getElementById("profileMenu").style.display = "block";
    } else {
      document.getElementById("guestButtons").style.display = "flex";
      document.getElementById("profileMenu").style.display = "none";
    }
  });

  window.logoutUser = () => {
    signOut(auth).then(() => {
      window.location.href = "index.html";
    });
  };

  window.toggleProfileMenu = () => {
    const menu = document.getElementById("profileDropdown");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
  };
</script>
<!-- Firebase SDKs -->
<script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-auth-compat.js"></script>

<script>
  const firebaseConfig = {
    apiKey: "AIzaSyDrmkHrwzA6tLtuVRbRR8TeqgCTDMDHeuc",
    authDomain: "dragon-ghost-hosting.firebaseapp.com",
    projectId: "dragon-ghost-hosting",
    appId: "1:1014319371596:web:1c8455b5b211bdea87ebe9"
  };

  firebase.initializeApp(firebaseConfig);
  const auth = firebase.auth();

  const loginBtn = document.getElementById('loginBtn');
  const profileMenu = document.getElementById('profileMenu');
  const userEmail = document.getElementById('userEmail');

  auth.onAuthStateChanged(user => {
    if (user) {
      loginBtn.style.display = 'none';
      profileMenu.classList.remove('hidden');
      userEmail.textContent = user.email;
    } else {
      loginBtn.style.display = 'block';
      profileMenu.classList.add('hidden');
    }
  });

  loginBtn.addEventListener('click', () => {
    window.location.href = "login.html"; // Redirect to login page
  });

  function logout() {
    auth.signOut().then(() => {
      location.reload();
    });
  }
</script>

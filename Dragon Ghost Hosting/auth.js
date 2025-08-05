// auth.js
const firebaseConfig = {
  apiKey: "AIzaSyDrmkHrwzA6tLtuVRbRR8TeqgCTDMDHeuc",
  authDomain: "dragon-ghost-hosting.firebaseapp.com",
  projectId: "dragon-ghost-hosting",
  storageBucket: "dragon-ghost-hosting.appspot.com",
  messagingSenderId: "1014319371596",
  appId: "1:1014319371596:web:1c8455b5b211bdea87ebe9"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  auth.createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
      alert("Account created!");
      window.location.href = "dashboard.html";
    })
    .catch((error) => {
      alert(error.message);
    });
}

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      alert("Login successful!");
      window.location.href = "dashboard.html";
    })
    .catch((error) => {
      alert(error.message);
    });
}
<script>
  // Check user login state
  firebase.auth().onAuthStateChanged(function(user) {
    const authButtons = document.getElementById("auth-buttons");
    const userProfile = document.getElementById("user-profile");
    const userEmail = document.getElementById("user-email");

    if (user) {
      // User is signed in
      authButtons.style.display = "none";
      userProfile.style.display = "flex";
      userEmail.textContent = user.email;
    } else {
      // User not logged in
      authButtons.style.display = "block";
      userProfile.style.display = "none";
    }
  });

  function toggleProfileMenu() {
    const menu = document.getElementById("profile-menu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
  }

  function logout() {
    firebase.auth().signOut().then(() => {
      window.location.href = "index.html";
    }).catch((error) => {
      console.error("Logout Error:", error);
    });
  }
</script>

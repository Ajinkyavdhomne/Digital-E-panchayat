function logout() {
    firebase.auth().signOut()
        .then(() => {
            console.log("User logged out");
            window.location.replace("login.html");
        })
        .catch((error) => {
            console.error("Logout error:", error);
            alert("Logout failed");
        });
}

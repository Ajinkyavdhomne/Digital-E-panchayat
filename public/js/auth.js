// ================= REGISTER =================
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            const userCred = await auth.createUserWithEmailAndPassword(email, password);

            await db.collection("users").doc(userCred.user.uid).set({
                name: name,
                email: email,
                role: "user",
                createdAt: new Date()
            });

            logAction("USER_REGISTER", { email });

            alert("Registration successful");
            window.location.href = "login.html";
        } catch (error) {
            alert(error.message);
        }
    });
}

// ================= LOGIN =================
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const role = document.getElementById("role").value;

        try {
            const userCred = await auth.signInWithEmailAndPassword(email, password);
            const userDoc = await db.collection("users").doc(userCred.user.uid).get();

            if (!userDoc.exists || userDoc.data().role !== role) {
                alert("Role mismatch");
                return;
            }

            logAction("USER_LOGIN", { email, role });

            if (role === "admin") window.location.href = "admin.html";
            else if (role === "staff") window.location.href = "staff.html";
            else window.location.href = "user.html";

        } catch (error) {
            alert(error.message);
        }
    });
}

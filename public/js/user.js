auth.onAuthStateChanged(user => {
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    db.collection("services").onSnapshot(snapshot => {
        const container = document.getElementById("services");
        container.innerHTML = "";

        snapshot.forEach(doc => {
            const service = doc.data();
            container.innerHTML += `
                <div>
                    <h4>${service.name}</h4>
                    <p>${service.description}</p>
                    <button onclick="applyService('${doc.id}')">Apply</button>
                </div>
            `;
        });
    });
});

function applyService(serviceId) {
    auth.onAuthStateChanged(user => {
        if (!user) return;

        db.collection("applications").add({
            userId: user.uid,
            serviceId: serviceId,
            status: "Pending",
            appliedAt: new Date()
        });

        logAction("SERVICE_APPLIED", { serviceId });
        alert("Application submitted");
    });
    function logout() {
    auth.signOut()
        .then(() => {
            logAction("USER_LOGOUT");
            window.location.href = "login.html";
        })
        .catch(error => {
            alert("Logout failed");
            console.error(error);
        });
}

}

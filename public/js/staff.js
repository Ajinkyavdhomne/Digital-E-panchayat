auth.onAuthStateChanged(user => {
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    db.collection("applications").onSnapshot(snapshot => {
        const container = document.getElementById("applications");
        container.innerHTML = "";

        snapshot.forEach(doc => {
            const app = doc.data();
            container.innerHTML += `
                <div>
                    <p>Service ID: ${app.serviceId}</p>
                    <p>Status: ${app.status}</p>
                    <button onclick="updateStatus('${doc.id}', 'Approved')">Approve</button>
                    <button onclick="updateStatus('${doc.id}', 'Rejected')">Reject</button>
                </div>
            `;
        });
    });
});

function updateStatus(id, status) {
    db.collection("applications").doc(id).update({ status });
    logAction("STAFF_UPDATED_APPLICATION", { applicationId: id, status });
}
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


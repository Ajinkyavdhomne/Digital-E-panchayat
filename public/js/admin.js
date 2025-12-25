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

function addService() {
    const name = document.getElementById("serviceName").value;
    const description = document.getElementById("serviceDesc").value;

    if (!name || !description) {
        alert("Enter all details");
        return;
    }

    db.collection("services").add({
        name: name,
        description: description,
        createdAt: new Date()
    });

    logAction("SERVICE_CREATED", { name });
    alert("Service added");
}

function updateStatus(id, status) {
    db.collection("applications").doc(id).update({ status });
    logAction("APPLICATION_STATUS_UPDATED", { applicationId: id, status });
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

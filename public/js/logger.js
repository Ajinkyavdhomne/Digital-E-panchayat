function logAction(action, details = {}) {
    auth.onAuthStateChanged(user => {
        db.collection("logs").add({
            userId: user ? user.uid : "anonymous",
            action: action,
            details: details,
            timestamp: new Date()
        });
    });
}

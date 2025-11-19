document.getElementById("updateNameBtn").addEventListener("click", () => {
    const newName = prompt("Enter a new name:");
    if (newName) {
        document.getElementById("profileName").textContent = newName;
    }
});

document.getElementById("updateRoleBtn").addEventListener("click", () => {
    const newRole = prompt("Enter your new role:");
    if (newRole) {
        document.getElementById("profileRole").textContent = newRole
    }
})

document.getElementById("toggleStatusBtn").addEventListener("click", () => {
    document.getElementById("profileCard").classList.toggle("active-status")
})

document.getElementById("changeImageBtn").addEventListener("click", () => {
    const newImage = prompt("Enter URL for new image")
    if (newImage) {
        document.getElementById("profileImage").src = newImage
    }
})
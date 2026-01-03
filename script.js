// ===============================
// DOM Elements
// ===============================
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");
const roleBlocks = document.querySelectorAll(".role-block");
const selectedRoleInput = document.getElementById("selectedRole");
const placeholderText = document.querySelector(".placeholder-text");

// Content Sections
const guestContent = document.getElementById("guestContent");
const participantContent = document.getElementById("participantContent");
const communicatorContent = document.getElementById("communicatorContent");

// Payment Elements (Participant)
const paySelectPart = document.getElementById("paymentParticipant");
const onlineBlockPart = document.getElementById("onlineBlockParticipant");

// Payment Elements (Communicator)
const paySelectComm = document.getElementById("paymentCommunicator");
const onlineBlockComm = document.getElementById("onlineBlockCommunicator");

// ===============================
// 1. Role Selection Logic
// ===============================
roleBlocks.forEach(block => {
    block.addEventListener("click", () => {
        // Reset styles
        roleBlocks.forEach(b => b.classList.remove("active"));
        block.classList.add("active");

        // Update hidden input
        const role = block.getAttribute("data-role");
        selectedRoleInput.value = role;

        // Update UI
        updateDetailsBox(role);
    });
});

function updateDetailsBox(role) {
    if(placeholderText) placeholderText.style.display = "none";
    
    // Hide all blocks first
    guestContent.style.display = "none";
    participantContent.style.display = "none";
    communicatorContent.style.display = "none";

    // Show selected block
    if (role === "guest") guestContent.style.display = "block";
    else if (role === "participant") participantContent.style.display = "block";
    else if (role === "communicator") communicatorContent.style.display = "block";
}

// ===============================
// 2. Payment Dropdown Logic
// ===============================

// Participant Dropdown Listener
paySelectPart.addEventListener("change", function() {
    if(this.value === "online") {
        onlineBlockPart.style.display = "block";
    } else {
        onlineBlockPart.style.display = "none";
    }
});

// Communicator Dropdown Listener
paySelectComm.addEventListener("change", function() {
    if(this.value === "online") {
        onlineBlockComm.style.display = "block";
    } else {
        onlineBlockComm.style.display = "none";
    }
});

// ===============================
// 3. Form Submission & Validation
// ===============================

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // --- Common Fields ---
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const affiliation = document.getElementById("affiliation").value.trim();
    const role = selectedRoleInput.value;

    if (!name || !email || !phone || !affiliation) {
        showError("Please fill in all personal information.");
        return;
    }

    if (!role) {
        showError("Please select a role.");
        return;
    }

    // --- Role Specific Validation ---
    
    // PARTICIPANT VALIDATION
    if (role === "participant") {
        const uni = document.getElementById("university").value.trim();
        const level = document.getElementById("level").value.trim();
        if (!uni || !level) {
            showError("Please fill in University and Level.");
            return;
        }

        // Check Online Payment
        if (paySelectPart.value === "online") {
            const cardNum = document.getElementById("cardNumParticipant").value.trim();
            const cardCvc = document.getElementById("cardCvcParticipant").value.trim();
            if(!cardNum || !cardCvc) {
                showError("Please enter valid Edahabia card details.");
                return;
            }
        }
    }

    // COMMUNICATOR VALIDATION
    if (role === "communicator") {
        const topic = document.getElementById("topic").value.trim();
        const inst = document.getElementById("institution").value.trim();
        if (!topic || !inst) {
            showError("Please fill in Topic and Institution.");
            return;
        }

        // Check Online Payment
        if (paySelectComm.value === "online") {
            const cardNum = document.getElementById("cardNumCommunicator").value.trim();
            const cardCvc = document.getElementById("cardCvcCommunicator").value.trim();
            if(!cardNum || !cardCvc) {
                showError("Please enter valid Edahabia card details.");
                return;
            }
        }
    }

    // Success
    showSuccess("Registration Successful! (Payment Processed)");
});

// Helpers
function showError(text) {
    message.textContent = "⚠ " + text;
    message.style.color = "#d32f2f";
}

function showSuccess(text) {
    message.textContent = "✔ " + text;
    message.style.color = "#388E3C";
}
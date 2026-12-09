const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const inputs = contactForm.querySelectorAll("input");
    const messageBox = document.getElementById("formMessage");
    const button = contactForm.querySelector("button");

    const formData = {
        name: inputs[0].value.trim(),
        email: inputs[1].value.trim(),
        subject: inputs[2].value.trim(),
        message: contactForm.querySelector("textarea").value.trim()
    };

    button.disabled = true;
    button.textContent = "Sending...";

    try {
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        messageBox.textContent = result.message;
        messageBox.style.color = "green";
        contactForm.reset();

    } catch (error) {
        messageBox.textContent = "Error: " + error.message;
        messageBox.style.color = "red";
    } finally {
        button.disabled = false;
        button.textContent = "Send Message →";
    }
});

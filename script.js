const feedbackForm = document.getElementById("feedbackForm");

const message = document.getElementById("message");

feedbackForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const rating = Number(
        document.getElementById("rating").value
    );

    const comment = document.getElementById("comment").value.trim();

    try {
        const response = await fetch("/api/feedback", {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({
                name,
                rating,
                comment,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        message.textContent = data.message;
        message.style.color = "green";

        feedbackForm.reset();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
});
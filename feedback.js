const feedbackList = document.getElementById("feedbackList");

async function getFeedback() {
    try {
        const response = await fetch("/api/feedback");

        if (!response.ok) {
            throw new Error("Unable to fetch feedback");
        }

        const feedbacks = await response.json();

        feedbackList.innerHTML = "";

        if (feedbacks.length === 0) {
            feedbackList.textContent = "No feedback submitted yet.";
            return;
        }

        feedbacks.forEach((feedback) => {
            const card = document.createElement("div");

            card.className = "feedback-card";

            const name = document.createElement("h3");
            name.textContent = feedback.name;

            const rating = document.createElement("p");
            rating.textContent = `Rating: ${"⭐".repeat(feedback.rating)}`;

            const comment = document.createElement("p");
            comment.textContent = feedback.comment;

            card.append(name, rating, comment);

            feedbackList.appendChild(card);
        });

    } catch (error) {
        feedbackList.textContent = error.message;
    }
}

getFeedback();
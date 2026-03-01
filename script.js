document.addEventListener("DOMContentLoaded", () => {
    const checkBtn = document.getElementById("checkBtn");
    const newsInput = document.getElementById("newsInput");
    const resultContainer = document.getElementById("resultContainer");
    const resultBox = document.getElementById("resultBox");
    const resultTitle = document.getElementById("resultTitle");
    const resultDesc = document.getElementById("resultDesc");

    checkBtn.addEventListener("click", () => {
        const text = newsInput.value.trim();

        if (text === "") {
            alert("Please paste some news content to check.");
            return;
        }

        // Show loading state
        checkBtn.classList.add("loading");
        resultContainer.classList.add("hidden");

        // Simulate API delay (e.g., sending text to backend model)
        setTimeout(() => {
            checkBtn.classList.remove("loading");

            // Basic logic to determine if the text is fake or real news.
            // If the user types any context indicating fake news it will flag it.
            const lowerText = text.toLowerCase();
            const fakeKeywords = ["fake", "hoax", "false", "scam", "clickbait", "rumor", "conspiracy", "aliens", "prank", "gossip", "untrue", "unverified"];

            // Check if any fake keywords are in the text
            const isFake = fakeKeywords.some(keyword => lowerText.includes(keyword));

            // Show result
            resultContainer.classList.remove("hidden");

            // Update the UI classes based on the result
            resultBox.className = "result-box"; // Reset classes

            if (isFake) {
                resultBox.classList.add("fake");
                resultTitle.textContent = "Fake News Detected!";
                resultDesc.textContent = "Our model indicates that this article contains language patterns consistent with fake news or deceptive content.";
            } else {
                resultBox.classList.add("real");
                resultTitle.textContent = "Likely Real News";
                resultDesc.textContent = "Our model indicates that this article appears to be authentic and doesn't trigger fake news linguistic patterns.";
            }

            // Add slight animation
            resultContainer.style.opacity = '0';
            setTimeout(() => {
                resultContainer.style.opacity = '1';
                resultContainer.style.display = 'block';
            }, 50);

        }, 1500); // 1.5 seconds loading simulation
    });
});

document.addEventListener("DOMContentLoaded", () => {

    const passwordInput =
        document.getElementById("passwordInput");

    const analyzeBtn =
        document.getElementById("analyzeBtn");

    const togglePassword =
        document.getElementById("togglePassword");

    /* =========================
       SHOW / HIDE PASSWORD
    ========================= */

    togglePassword.addEventListener("click", () => {

        if(passwordInput.type === "password"){

            passwordInput.type = "text";

            togglePassword.textContent = "Hide";

        }else{

            passwordInput.type = "password";

            togglePassword.textContent = "Show";

        }

    });

    /* =========================
       ANALYZE PASSWORD
    ========================= */

    analyzeBtn.addEventListener("click", () => {

        const password =
            passwordInput.value.trim();

        if(password.length === 0){

            alert("Please enter a password.");

            return;
        }

        const result =
            analyzePassword(password);

        updateStrength(result);

        updateStats(result);

        updateChecks(result.checks);

        updateThreats(result.threats);

        updateRecommendations(
            result.recommendations
        );

    });

});
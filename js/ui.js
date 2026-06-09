/* =========================
   PASSWORD ANALYZER UI.JS
========================= */

/* =========================
   STRENGTH BAR
========================= */

function updateStrength(result){

    const strengthBar =
        document.getElementById("strengthBar");

    const strengthText =
        document.getElementById("strengthText");

    strengthBar.style.width =
        result.width;

    strengthBar.style.background =
        result.color;

    strengthText.textContent =
        `Strength: ${result.strength}`;

    strengthText.style.color =
        result.color;
}

/* =========================
   SCORE + ENTROPY + CRACK TIME
========================= */

function updateStats(result){

    document.getElementById(
        "scoreValue"
    ).textContent =
        `${result.score} / 100`;

    document.getElementById(
        "entropyValue"
    ).textContent =
        `${result.entropy} Bits`;

    document.getElementById(
        "crackTimeValue"
    ).textContent =
        result.crackTime;
}

/* =========================
   SECURITY CHECKS
========================= */

function updateChecks(checks){

    const mapping = {

        length:
        document.getElementById(
            "lengthCheck"
        ),

        uppercase:
        document.getElementById(
            "uppercaseCheck"
        ),

        lowercase:
        document.getElementById(
            "lowercaseCheck"
        ),

        numbers:
        document.getElementById(
            "numberCheck"
        ),

        symbols:
        document.getElementById(
            "symbolCheck"
        )

    };

    Object.keys(mapping).forEach(key => {

        const element =
            mapping[key];

        if(checks[key]){

            element.innerHTML =
                `✓ ${capitalize(key)}`;

            element.style.background =
                "rgba(34,197,94,.10)";

            element.style.border =
                "1px solid #22c55e";

            element.style.color =
                "#22c55e";

        }else{

            element.innerHTML =
                `✗ ${capitalize(key)}`;

            element.style.background =
                "rgba(239,68,68,.10)";

            element.style.border =
                "1px solid #ef4444";

            element.style.color =
                "#ef4444";
        }

    });

}

/* =========================
   THREAT DETECTION
========================= */

function updateThreats(threats){

    const threatOutput =
        document.getElementById(
            "threatOutput"
        );

    if(threats.length === 0){

        threatOutput.style.borderLeft =
            "4px solid #22c55e";

        threatOutput.innerHTML =
        `
        <div style="
            color:#22c55e;
            font-weight:500;
        ">
            ✓ No threats detected.
        </div>
        `;

        return;
    }

    threatOutput.style.borderLeft =
        "4px solid #ef4444";

    let html = "";

    threats.forEach(threat => {

        html +=
        `
        <div style="
            color:#ef4444;
            margin-bottom:10px;
        ">
            ⚠ ${threat}
        </div>
        `;

    });

    threatOutput.innerHTML = html;
}

/* =========================
   RECOMMENDATIONS
========================= */

function updateRecommendations(
    recommendations
){

    const recommendationList =
        document.getElementById(
            "recommendationList"
        );

    recommendationList.innerHTML = "";

    recommendations =
        [...new Set(recommendations)];

    if(recommendations.length === 0){

        recommendationList.innerHTML =
        `
        <li style="
            color:#22c55e;
            list-style:none;
        ">
            ✓ Password looks secure.
        </li>

        <li style="
            color:#22c55e;
            list-style:none;
            margin-top:10px;
        ">
            ✓ No recommendations required.
        </li>
        `;

        return;
    }

    recommendations.forEach(item => {

        const li =
            document.createElement("li");

        li.textContent = item;

        recommendationList.appendChild(
            li
        );

    });

}

/* =========================
   HELPER
========================= */

function capitalize(text){

    return (
        text.charAt(0)
        .toUpperCase()
        + text.slice(1)
    );

}
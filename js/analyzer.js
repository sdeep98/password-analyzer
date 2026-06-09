/* =========================
   CYBERSHIELD ANALYZER
========================= */

const commonPasswords = [
    "123456",
    "12345678",
    "password",
    "password123",
    "admin",
    "qwerty",
    "welcome",
    "abc123",
    "letmein",
    "iloveyou"
];

function analyzePassword(password){

    let score = 0;

    let recommendations = [];

    let threats = [];

    const hasUppercase = /[A-Z]/.test(password);

    const hasLowercase = /[a-z]/.test(password);

    const hasNumber = /[0-9]/.test(password);

    const hasSymbol = /[^A-Za-z0-9]/.test(password);

    const length = password.length;

    /* =========================
       LENGTH
    ========================= */

    if(length >= 12){

        score += 25;

    }else if(length >= 8){

        score += 15;

        recommendations.push(
            "Increase password length to 12+ characters."
        );

    }else{

        recommendations.push(
            "Password is too short."
        );
    }

    /* =========================
       UPPERCASE
    ========================= */

    if(hasUppercase){

        score += 15;

    }else{

        recommendations.push(
            "Add uppercase letters."
        );
    }

    /* =========================
       LOWERCASE
    ========================= */

    if(hasLowercase){

        score += 15;

    }else{

        recommendations.push(
            "Add lowercase letters."
        );
    }

    /* =========================
       NUMBERS
    ========================= */

    if(hasNumber){

        score += 15;

    }else{

        recommendations.push(
            "Add numeric characters."
        );
    }

    /* =========================
       SYMBOLS
    ========================= */

    if(hasSymbol){

        score += 20;

    }else{

        recommendations.push(
            "Add special symbols."
        );
    }

    /* =========================
       COMMON PASSWORD
    ========================= */

    if(commonPasswords.includes(password.toLowerCase())){

        score -= 40;

        threats.push(
            "Common password detected."
        );

        recommendations.push(
            "Avoid commonly used passwords."
        );
    }

    /* =========================
       SEQUENTIAL PATTERNS
    ========================= */

    const weakPatterns = [
        "1234",
        "12345",
        "123456",
        "abcd",
        "abcdef",
        "qwerty"
    ];

    weakPatterns.forEach(pattern => {

        if(password.toLowerCase().includes(pattern)){

            score -= 15;

            threats.push(
                `Sequential pattern detected: ${pattern}`
            );

            recommendations.push(
                "Avoid predictable patterns."
            );
        }

    });

    /* =========================
       REPEATED CHARACTERS
    ========================= */

    if(/(.)\1{2,}/.test(password)){

        score -= 10;

        threats.push(
            "Repeated character sequence detected."
        );

        recommendations.push(
            "Avoid repeating characters."
        );
    }

    /* =========================
       SCORE LIMITS
    ========================= */

    if(score < 0){

        score = 0;
    }

    if(score > 100){

        score = 100;
    }

    /* =========================
       STRENGTH LEVEL
    ========================= */

    let strength = "";

    let color = "";

    let width = "";

    if(score < 40){

        strength = "Weak";

        color = "#ff3b30";

        width = "30%";

    }else if(score < 75){

        strength = "Medium";

        color = "#ff9500";

        width = "65%";

    }else{

        strength = "Strong";

        color = "#00ff9d";

        width = "100%";
    }

    /* =========================
       ENTROPY
    ========================= */

    let charsetSize = 0;

    if(hasLowercase) charsetSize += 26;

    if(hasUppercase) charsetSize += 26;

    if(hasNumber) charsetSize += 10;

    if(hasSymbol) charsetSize += 32;

    let entropy = 0;

    if(length > 0 && charsetSize > 0){

        entropy =
        (
            length *
            Math.log2(charsetSize)
        ).toFixed(2);
    }

    /* =========================
       CRACK TIME
    ========================= */

    let crackTime = "";

    if(score < 25){

        crackTime =
        "Instantly";

    }else if(score < 50){

        crackTime =
        "Minutes to Hours";

    }else if(score < 75){

        crackTime =
        "Days to Months";

    }else{

        crackTime =
        "Years to Centuries";
    }

    /* =========================
       SECURITY CHECKS
    ========================= */

    const checks = {

        length: length >= 8,

        uppercase: hasUppercase,

        lowercase: hasLowercase,

        numbers: hasNumber,

        symbols: hasSymbol

    };

    /* =========================
       RETURN DATA
    ========================= */

    return {

        score,

        strength,

        color,

        width,

        entropy,

        crackTime,

        threats,

        recommendations,

        checks

    };

}
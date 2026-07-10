function recommendCourse() {
    let interest = document.getElementById("interest").value;
    let result = document.getElementById("result");

    if (interest === "") {
        result.innerHTML = "Please select an interest.";
        return;
    }

    let course = "";

    switch (interest) {
        case "programming":
            course = "Python Programming";
            break;

        case "data-science":
            course = "Data Science with Python";
            break;

        case "web-development":
            course = "Full Stack Web Development";
            break;

        case "cyber-security":
            course = "Cyber Security Fundamentals";
            break;

        case "artificial-intelligence":
            course = "Introduction to Artificial Intelligence";
            break;

        default:
            course = "No course available.";
    }

    result.innerHTML =
        "<h3>Recommended Course:</h3><p>" + course + "</p>";
}

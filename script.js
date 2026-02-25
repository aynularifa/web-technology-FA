document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const studentId = document.getElementById("studentId").value;
    const email = document.getElementById("email").value;
    const facility = document.getElementById("facility").value;
    const datetime = document.getElementById("datetime").value;

    const message = document.getElementById("message");

    if (name && studentId && email && facility && datetime) {
        message.style.color = "green";
        message.textContent = "Facility booked successfully!";
    } else {
        message.style.color = "red";
        message.textContent = "Please fill in all fields.";
    }
});

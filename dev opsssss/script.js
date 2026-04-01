function validateForm() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value;

    if (name == "" || email == "" || mobile == "") {
        alert("Please fill all fields");
        return false;
    }

    alert("Form Submitted Successfully!");
    return true;
}
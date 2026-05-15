function showContact() {

    var contact = document.getElementById("contact");
    var button = document.getElementById("btn");

    if (contact.innerHTML == "") {
        contact.innerHTML = "Email: s445500171@std.su.edu.sa";
        button.innerHTML = "Hide Contact Information";
    }

    else {
        contact.innerHTML = "";
        button.innerHTML = "Show Contact Information";
    }
}
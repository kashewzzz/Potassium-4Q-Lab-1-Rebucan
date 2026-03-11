function validateForm() {
    let username = document.forms["Grocery-checkout"]["username"].value;
    document.forms["Grocery-checkout"]["username"].value = username.trim();
    if (username.trim() === "") {
        alert("Enter name!");
        return false;
    }

    return true;
}
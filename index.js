function validateForm() {
    let user = document.forms["grocery-form"]["user"].value;
    document.forms["grocery-form"]["user"].value = user.trim();
    if (user.trim()=== ""){
        alert("Name is required!");
        return false;
    }
    return true;
}
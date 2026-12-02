function validateForm()
{
    let full_name = document.getElementById("full_name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    if(full_name == "" || email == "" || message == "")
    {
        alert("Full name, email and message are required");
    }
    else
    {
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email))
        {
            alert("Please enter a valid email address");
        }
        let full_nameRegex = /^.{2,}\s+.{2,}$/;
        if(!full_nameRegex.test(full_name))
        {
            alert("Please enter a full name");
        }
        let messageRegex = /^.{5,}[^\s@]+$/;
        if(!messageRegex.test(message))
        {
            alert("Please enter a longer message");
        }
    }
}
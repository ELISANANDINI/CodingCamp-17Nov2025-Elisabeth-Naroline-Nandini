welcomeMessage();

///function to prompt for their name and display welcome message
function welcomeMessage(){
    /// Prompt the user to enter their name
    let userName = prompt("Please enter your name:");
   
    /// If the user did not enter a name, set a default name, default is "Guest"
    if (userName === ""|| userName === null) {
        userName = "Guest";
    }

    /// Update the welcome message on the webpage
    document.getElementById("welcome-speech").innerText = "Welcome, " + userName + "!";
}


////function to validate the message form (to be implemented later)
function validateForm() {

}
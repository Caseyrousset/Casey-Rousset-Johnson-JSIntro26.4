/* JS file for Casey Rousset-Johnson's Portfolio index.html Page */

// variable for the message section
let messageSection = document.querySelector("#messages");

// variable for the unordered list in the message section
let messageList = messageSection.querySelector("ul");

// ===== FOOTER ===== //

console.log("Javascript is connected!");

let today = new Date();
let thisYear = today.getFullYear();

let footer = document.createElement("footer");
document.body.appendChild(footer);

let copyright = document.createElement("p");
copyright.innerHTML = `&copy; ${thisYear} Casey Rousset-Johnson`;
footer.appendChild(copyright);
footer.style.marginLeft = "20px";


// ====== SKILLS ===== //

let skills = ["JavaScript", "HTML", "CSS", "GitHub"];

let skillsSection = document.querySelector("#skills");
let skillsList = skillsSection.querySelector("ul");

for (let i = 0; i < skills.length; i++) {
    let skill = document.createElement("li");
    skill.textContent = skills[i];
    skillsList.appendChild(skill);
}

let allSkills = skillsList.querySelectorAll("li");

// add event listener to change skill to red as per the assignment challenge.
allSkills.forEach(function(item) {
    item.addEventListener("click", function() {
        item.style.fontWeight = "bold";
        item.style.color = "#FF5C35";
        setTimeout(resetSkills, 3000);
    });
})

// Did not like the look of the skills so I set a timeout to reset the skills back to normal after 3 seconds.
function resetSkills() {
    allSkills.forEach(function(item) {
        item.style.fontWeight = "normal";
        item.style.color = "var(--primary)";
    });
}

// ====== LESSON 8: ASYNC AND PROMISE ASSIGNMENT: LEAVE A MESSAGE ======

// Set a variable that selects the leave_message attribute of the Form element
let messageForm = document.querySelector('[name="leave_message"]');

// Add event listener for submit that retrieves the values inputted into the form fields
messageForm.addEventListener("submit", function (event) {
    // This prevents auto refresh of page and should be standard for submit events
    event.preventDefault();
    // Variables that take the submitted values from the form fields
    let name = event.target.usersName.value;
    let email = event.target.usersEmail.value;
    let message = event.target.usersMessage.value;

    // log to double check if the submit values are being stored
    console.log(`Name: ${name}, Email: ${email}, Message: ${message}`);
    
    // Display Message List

    // variable for new list items in the unordered list of the message section
    let newMessage = document.createElement("li");

    // The span here is where the message is located and will be used later for edit functionality
    newMessage.innerHTML = `<a href="mailto:${email}">${name}:</a>
    <br>
    <span>${message}</span>
    <br>`;
    // Add messageText class to new messages
    newMessage.classList.add("messageText");

    // Create remove button
    let removeButton = document.createElement("button");
    removeButton.innerHTML = "remove";
    removeButton.type = "button";
    
    // Add event listener that uses remove method to target the parent node (the li in this case)
    removeButton.addEventListener("click", function() {
        let entry = removeButton.parentNode;
        entry.remove();

        // Use checkMessages function to remove message section if empty after message removed
        checkMessages();
    });

// ===== EDIT BUTTON =====

    // Add edit button
    let editButton = document.createElement("button");
    editButton.innerHTML = "edit";
    editButton.type = "button";

    // Add save button
    let saveButton = document.createElement("button");
    saveButton.innerHTML = "save";
    saveButton.type = "button";
    saveButton.style.display = "none";

    // Add cancel button
    let cancelButton = document.createElement("button");
    cancelButton.innerHTML = "cancel";
    cancelButton.type = "button";
    cancelButton.style.display = "none";

    // ====== Edit Button Functionality =====
    // REVIEW THIS - took me a while to do this and lots of googling. Not very confident in this and I imagine it can be done much better.

    // Make a new variable that takes the new li element (newMessage) and selects the span element within
    let spanMessage = newMessage.querySelector('span');
    // Make a new variable for the textContent in the span element
    let originalMessage = spanMessage.textContent;

    // Add event listener
    editButton.addEventListener("click", function() {
        // Make an editable text field variable
        let editField = document.createElement("textarea");
        // Set the value of the editField to the original message in the span element
        editField.value = spanMessage.textContent;
        // ReplaceWith to update message
        spanMessage.replaceWith(editField);
        // Make Save and Cacel buttons visible, hide edit button
        editButton.style.display = "none";
        // Save and Cancel set to inline to stay on same line
        saveButton.style.display = "inline";
        cancelButton.style.display = "inline";

        // Add event listener to save button
        saveButton.addEventListener("click", function() {
            // Set message in span element to message in edit field
            spanMessage.textContent = editField.value;
            // Update originalMessage to the new value
            originalMessage = editField.value; 
            editField.replaceWith(spanMessage);
            // Make edit button visible and hide save and cancel buttons
            editButton.style.display = "inline";
            // Save and Cancel set to inline to stay on same line
            saveButton.style.display = "none";
            cancelButton.style.display = "none";
        });

        // Add event listener to cancel button
        cancelButton.addEventListener("click", function() {
            //set span message to original text
            spanMessage.textContent = originalMessage;
            editField.replaceWith(spanMessage);
            // Make edit button visible and hide save and cancel buttons
            editButton.style.display = "inline";
            // Save and Cancel set to inline to stay on same line
            saveButton.style.display = "none";
            cancelButton.style.display = "none";
        });
    }); 

    // Append the remove button and edit/save/cancel buttons onto new messages
    newMessage.appendChild(editButton);
    newMessage.appendChild(saveButton);
    newMessage.appendChild(cancelButton);
    newMessage.appendChild(removeButton);

    // Append new messages to the message list
    messageList.appendChild(newMessage);

    // clear the form fields with reset() method
    messageForm.reset();

    // Call checkMessage() after a new message is added
    checkMessages();
});

// HIDE EMPTY MESSAGE SECTION CHALLENGE

// Call checkMessages function to remove message section if empty
checkMessages();

// Use conditional to add display: none; or dislpay: "block"; to the style page

function checkMessages() {
    if (messageList.children.length === 0) {
        messageSection.style.display = "none";
    } else {
        messageSection.style.display = "block";
    };
};

// ====== LESSON 9: THE FETCH API ======

// Not much to comment here. Everything is spelled out on the assingment page. 
// Variable for Projects based on HTML ID
const projectSection = document.querySelector("#projects");
// Variable for project list items based on empty unodered list in Project section.
const projectList = projectSection.querySelector("ul");

// Fetch api for my github repository data
fetch("https://api.github.com/users/Caseyrousset/repos")
    // First .then chain originaly to return json data.
    // Added if statement to throw error in case of issues
    .then(response => {
        if (!response.ok) {
            // Throws status to .catch below
            throw new Error(response.status);
        }
        return response.json();
    })
    // Second .then that originally console logged parsed json data to look through and locate repo names.
    // Added a for loop that creates a li item with the repo name and appends it to the project ul.
    .then(repositories => {
        console.log(repositories);
        for (let i = 0; i < repositories.length; i++) {
            let project = document.createElement("li");
            let projectCard = document.createElement("article");
            let projectTitle = document.createElement("a");
            projectTitle.href = repositories[i].svn_url;
            projectTitle.textContent = repositories[i].name;
            projectTitle.classList.add("project-title");
            let projectDate = document.createElement("div");
            projectDate.classList.add("project-date");
            // Iterates throught the repository array. Brackets to select from the array. Name to select the name key.
            // projectTitle.innerHTML = `<a href="${repositories[i].url}">${repositories[i].name}</a>`;
            projectDate.textContent = new Date(repositories[i].created_at).getFullYear();
            projectList.appendChild(project);
            project.appendChild(projectCard);
            projectCard.classList.add("project-card");
            projectCard.appendChild(projectTitle);
            projectCard.appendChild(projectDate);            
        }
    })
    // .catch used to catch error from earlier and log it in the console. I have it so Error response.status is logged.
    .catch(error => console.error("Error", error));
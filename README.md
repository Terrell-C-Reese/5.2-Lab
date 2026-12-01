# 5.2-Lab


How did event.preventDefault() help in handling form submission?


The .preventDefault() method essentially stops the form from being reloaded. By default, the form tag triggers an HTTP request which would lead to a refreshing of the page or may open a new page given the circumstance. This gives JavaScript full control to run final validation checks across all inputs among a host of other tasks that would make sure that the information given wouldn't be reset due to an error.


What is the difference between HTML5 validation attributes and JavaScript-based validation? Why might you use both?


The HTML validation attributes are built into HTML5, whereas the JavaScript validations use event listeners and logic (like comparing two separate fields) to validate data dynamically and control exactly how and when errors appear in the DOM. HTML5 attributes define the rules cleanly in one place while JavaScript intercepts .validity properties and allows custom error messages and handles cross-field checks (like matching passwords) that HTML5 attributes cannot do alone.


Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?


When the form passes validation on submit, it stores the trimmed username in the browser under a custom key. When the page loads or refreshes, the listener calls the saved data. If a value exists, it pre-fills the username field and runs validateUsername() so the field immediately reflects its valid state. localStorage stores data as plain text with no encryption and never expires automatically. If any sort of attacks were to happen everything within the local storage would be accessible. This is why we don't store specific info like card information, passwords, etc.


Describe a challenge you faced in implementing the real-time validation and how you solved it.


Keeping the Confirm Password field accurate in real time when a user goes back to edit the main Password field. If a user entered matching passwords and then changed the primary password, the confirmation field would falsely remain marked as valid unless they clicked back into it. Also the invalid class could trigger the red error before a user could enter in the needed information. I decided to make seperate classes to act as a "switch" rather than using the built in class.


How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?


Setting up validity states allowed me to apply a custom message for each input that would be concise and understandable for the user to adjust their chosen input per field. Aria-live="polite" announces status updates to assistive technologies, and invalid submissions automatically call .focus() on the first broken input to guide the user straight to the problem.



// Function to fetch data from a public API (JSONPlaceholder)
async function fetchUserData() {
    try {
        // 1. Initiate the network request
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        // 2. Check if the response is successful (status 200-299)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // 3. Parse the JSON body into a JS object
        const data = await response.json();

        // 4. Display the data (e.g., in the console or DOM)
        console.log("User Data:", data);
        displayInDOM(data);

    } catch (error) {
        // Handling errors (network issues, syntax errors, etc.)
        console.error("Failed to fetch data:", error);
    }
}

function displayInDOM(users) {
    const list = document.getElementById('user-list');
    users.forEach(user => {
        const li = document.createElement('li');
        li.textContent = `${user.name} - ${user.email}`;
        list.appendChild(li);
    });
}

fetchUserData();
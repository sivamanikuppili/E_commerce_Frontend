// Function to handle search and scroll to the searched element
function handleSearch(event) {
    event.preventDefault(); // Prevent the form from submitting

    const searchInput = document.getElementById('search');
    const searchQuery = searchInput.value.trim().toLowerCase(); // Get the search query and normalize it

    if (!searchQuery) {
        alert('Please enter a search term.'); // If the search query is empty, show an alert
        return;
    }

    // Get all elements that could contain the search term
    const elements = document.querySelectorAll('h2, .container div, .img');

    let foundElement = null;

    // Loop through elements to find a match
    elements.forEach(element => {
        const elementText = element.textContent.toLowerCase(); // Get the text content of the element

        if (elementText.includes(searchQuery)) {
            foundElement = element; // If the element contains the search query, set it as the found element
            return; // Exit the loop once a match is found
        }
    });

    if (foundElement) {
        // Scroll to the found element smoothly
        foundElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        alert('No results found for your search.'); // If no match is found, show an alert
    }
}

// Add event listener to the search form
document.querySelector('form').addEventListener('submit', handleSearch);
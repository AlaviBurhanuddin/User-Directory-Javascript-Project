import fetchUser  from './api.js'
import { sortByName } from './utils.js'
import { renderUserList, renderFilterInput } from './componets.js'

async function loadUsers() {
    try {
        // 1. Fetch users
        const users = await fetchUsers();
        
        // 2. Sort them by name
        const sortedUsers = sortByName(users);
        
        // 3. Render the list
        const userListHTML = renderUserList(sortedUsers);
        
        // 4. Insert into the DOM
        const app = document.getElementById('app');
        app.innerHTML = userListHTML;
        
        // 5. Store users globally for filtering
        window.allUsers = sortedUsers;
    } catch (error) {
        console.error('Failed to load users:', error);
    }
}

function setupFilter() {
    const filterInput = document.querySelector('.user-filter');
    if (!filterInput) return;
    
    filterInput.addEventListener('input', (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filtered = window.allUsers.filter(user => 
            user.name.toLowerCase().includes(searchTerm)
        );
        const app = document.getElementById('app');
        const userListHTML = renderUserList(filtered);
        app.innerHTML = userListHTML;
    });
}

// Load the users and then set up the filter
async function init() {
    // Render the filter input first
    const app = document.getElementById('app');
    app.innerHTML = renderFilterInput() + '<div id="user-list"></div>';
    
    // Load users
    await loadUsers();
    
    // Set up filter
    setupFilter();
}

// Start the app
init();
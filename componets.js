// components.js
import { formatUser } from './utils.js';

/**
 * renderUserList – returns an HTML string with each user as an <li>
 */
export function renderUserList(users) {
    if (!Array.isArray(users) || users.length === 0) {
        return '<ul></ul>';
    }
    const listItems = users.map(user => `<li>${formatUser(user)}</li>`).join('');
    return `<ul>${listItems}</ul>`;
}

/**
 * renderFilterInput – returns an HTML string with an <input> for filtering
 */
export function renderFilterInput(placeholder = 'Filter users...') {
    return `<input type="text" placeholder="${placeholder}" class="user-filter" />`;
}
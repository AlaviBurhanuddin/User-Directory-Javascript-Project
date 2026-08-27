// 1. capitalize – returns the string with the first letter capitalized
 export function capitalize(str) {
  if (typeof str !== 'string' || str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// 2. formatUser – formats a user object into "Name (Email) - City"
 export function formatUser(user) {
  // Destructure with default empty strings to avoid errors if properties are missing
  const { name = '', email = '', address: { city = '' } = {} } = user;
  return `${name} (${email}) - ${city}`;
}

// 3. sortByName – returns a new array sorted alphabetically by name (case‑insensitive)
 export function sortByName(users) {
  // Create a shallow copy to avoid mutating the original array
  return [...users].sort((a, b) => {
    const nameA = (a.name || '').toLowerCase();
    const nameB = (b.name || '').toLowerCase();
    if (nameA < nameB) return -1;
    if (nameA > nameB) return 1;
    return 0;
  });
}
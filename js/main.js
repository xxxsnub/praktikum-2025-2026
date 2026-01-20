import { findMaxValueInArray, findMinValueInArray, findAverageValueInArray } from './utils.js';

const numbers = [12, 5, 8, 3, 20, -1];
console.log('Max:', findMaxValueInArray(numbers));
console.log('Min:', findMinValueInArray(numbers));
console.log('Avg:', findAverageValueInArray(numbers));

const person = {
  firstName: 'Maria',
  lastName: 'Ivanova',
  age: 28
};

const personAddress = {
  street: 'Tsar Osvoboditel 15',
  city: 'Plovdiv',
  postalCode: '4000'
};

const personFull = { ...person, ...personAddress };
console.log('Merged person:', personFull);

export async function fetchPostsAndTitlesForUser(userId = 3) {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    if (!res.ok) throw new Error('Network response was not ok');
    const posts = await res.json();
    const titles = posts
      .filter(p => p.userId === userId)
      .map(p => p.title);
    console.log(`Titles for userId ${userId}:`, titles);
    return titles;
  } catch (err) {
    console.error('Failed to fetch posts:', err);
    return null;
  }
}
fetchPostsAndTitlesForUser(3);

export async function fetchAndLogSortedUserNames() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!res.ok) throw new Error('Network response was not ok');
    const users = await res.json();
    const names = users.map(u => u.name).sort((a, b) => a.localeCompare(b));
    console.log('Sorted user names:', names);
    return names;
  } catch (err) {
    console.error('Failed to fetch users:', err);
    return null;
  }
}
fetchAndLogSortedUserNames();

const loginData = [];

document.addEventListener("DOMContentLoaded", () =>
    {
  const loginForm = document.getElementById("loginForm");
  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");

 
  if (!loginForm || !emailInput || !passwordInput) {
    console.warn("Login form elements not found (loginForm/loginEmail/loginPassword).");
    return;
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value; 

    const entry = {
      email,
      password,
      time: new Date().toISOString(),
    };

    loginData.push(entry);

    console.log("✅ New login entry:", entry);
    console.table(loginData);

    loginForm.reset();
    
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const navCollapseEl = document.getElementById("mainNavbar");
  if (!navCollapseEl) return;

  const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl, { toggle: false });

  navCollapseEl.querySelectorAll("a.nav-link, a.btn").forEach((link) => {
    link.addEventListener("click", () => {

      if (navCollapseEl.classList.contains("show")) {
        bsCollapse.hide();
      }
    });
  });


  document.querySelectorAll('[data-bs-toggle="modal"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      if (navCollapseEl.classList.contains("show")) {
        bsCollapse.hide();
      }
    });
  });
});

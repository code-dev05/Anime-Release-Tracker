const LS_USERNAME = "anime_tracker_username";

export function isLoggedIn() {
  return !!localStorage.getItem(LS_USERNAME);
}

export function loginUser(username) {
  localStorage.setItem(LS_USERNAME, username);
}

export function logoutUser() {
  localStorage.removeItem(LS_USERNAME);
}

export function getLoggedInUser() {
  return localStorage.getItem(LS_USERNAME);
}

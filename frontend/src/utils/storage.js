const PREFIX = "anime_tracker_subs_";

export function getUserSubscriptions(username) {
  const raw = localStorage.getItem(PREFIX + username);
  return raw ? JSON.parse(raw) : [];
}

export function saveUserSubscriptions(username, list) {
  localStorage.setItem(PREFIX + username, JSON.stringify(list));
}

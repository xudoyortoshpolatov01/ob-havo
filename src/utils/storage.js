import { seedUsers, seedPosts, seedCourses } from "../data/seed";

export const STORAGE_KEYS = {
  users: "wizard_admin_users",
  posts: "wizard_social_posts",
  courses: "wizard_lms_courses",
  city: "wizard_weather_city"
};

export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    console.warn(`Could not read ${key}`, error);
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Could not save ${key}`, error);
  }
}

export const initialData = {
  users: readStorage(STORAGE_KEYS.users, seedUsers),
  posts: readStorage(STORAGE_KEYS.posts, seedPosts),
  courses: readStorage(STORAGE_KEYS.courses, seedCourses)
};

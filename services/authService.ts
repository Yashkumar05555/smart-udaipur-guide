
import { UserState, AppTheme, AppLanguage } from "../types";

const USERS_KEY = "udaipur_guide_users";
const SESSION_KEY = "udaipur_guide_session";

export const getStoredUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const registerUser = (name: string, email: string, pass: string) => {
  const users = getStoredUsers();
  if (users.find((u: any) => u.email === email)) {
    throw new Error("User already exists");
  }
  const newUser = { name, email, pass };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return newUser;
};

export const loginUser = (email: string, pass: string) => {
  const users = getStoredUsers();
  const user = users.find((u: any) => u.email === email && u.pass === pass);
  if (!user) {
    throw new Error("Invalid email or password");
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, email: user.email }));
  return user;
};

export const logoutUser = () => {
  localStorage.removeItem(SESSION_KEY);
};

// Fixed missing properties 'theme' and 'language' to comply with UserState interface
export const getSession = (): UserState | null => {
  const session = localStorage.getItem(SESSION_KEY);
  if (!session) return null;
  const data = JSON.parse(session);
  
  const savedTheme = localStorage.getItem('app_theme') as AppTheme;
  const savedLang = localStorage.getItem('app_lang') as AppLanguage;

  return {
    isLoggedIn: true,
    name: data.name,
    location: null,
    // Ensure the required selectedCity property is present
    selectedCity: 'Udaipur',
    theme: savedTheme || 'heritage',
    language: savedLang || 'en'
  };
};

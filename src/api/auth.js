import { API_URL } from "../constants";

export const authAPI = {
  /**
   * 🚀 Unified Registration Bridge
   * Maps straight to your PostgreSQL/Prisma endpoint
   * @param {Object} userData - { name, email, phone, password }
   */
  async signup(userData) {
    const response = await fetch(`${API_URL}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    return await response.json();
  },

  /**
   * 🔑 Unified Login Bridge
   * Sends the singular identifier string (Email OR Phone) along to your automated deductions controller
   * @param {Object} credentials - { identifier, password }
   */
  async login(credentials) {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });
    return await response.json();
  },

  /**
   * 🌐 Multi-Provider Federated OAuth Linker
   * @param {Object} oauthData - { provider, providerId, email, name }
   */
  async handleOAuth(oauthData) {
    const response = await fetch(`${API_URL}/oauth-callback`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(oauthData),
    });
    return await response.json();
  },
};

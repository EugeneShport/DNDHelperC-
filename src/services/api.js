const API_URL = "http://localhost:8080/api";

// Регистрация (уже есть)
export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error("Ошибка сервера");
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || "Ошибка сети");
  }
};

export const loginUser = async (userData) => {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    if (!response.ok) {
      throw new Error("Ошибка сервера");
    }
    return await response.json();
  } catch (error) {
    throw new Error(error.message || "Ошибка сети");
  }
};

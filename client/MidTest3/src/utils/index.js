const saveToLocalStorage = (key, value) => {
  const data = typeof value === "string" ? value : JSON.stringify(value);
  localStorage.setItem(key, data);
};

const removeFromLocalStorage = (key) => {
  localStorage.removeItem(key);
};

const getValueFromLocalStorage = (key) => {
  const data = localStorage.getItem(key);
  if (!data) return null;

  try {
    return JSON.parse(data);
  } catch {
    return data;
  }
};

export { saveToLocalStorage, removeFromLocalStorage, getValueFromLocalStorage };

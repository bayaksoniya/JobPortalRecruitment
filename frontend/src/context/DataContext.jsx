import { createContext, useContext, useState } from "react";

const DataContext = createContext(null);
const USERS_KEY = "careerconnect-users";

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function DataProvider({ children }) {
  const [users, setUsers] = useState(readUsers);

  function addUser(user) {
    const created = { ...user, status: "Active" };
    setUsers((currentUsers) => {
      const nextUsers = [...currentUsers, created];
      localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
      return nextUsers;
    });
    return created;
  }

  return (
    <DataContext.Provider value={{ users, addUser }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used inside DataProvider.");
  return context;
}

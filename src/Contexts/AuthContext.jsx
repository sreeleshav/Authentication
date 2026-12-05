
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import {
  loginUser,
  registerUser,
  checkUsername,
  checkEmail,
  getUserById
} from "../Services/authApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  

  
  const login = async (credentials) => {
    const foundUser = await loginUser(
      credentials.email,
      credentials.password
    );

    if (!foundUser) {
      throw new Error("Invalid email or password");
    }

    localStorage.setItem("userId", foundUser.id);

    const { password, ...safeUser } = foundUser;

    setUser(safeUser);

    return safeUser;
  };

  
  const register = async (userData) => {
    const exists = await checkUsername(userData.username);

    if (exists) {
      throw new Error("Username already exists");
    }

    const newUser = await registerUser(userData);

    localStorage.setItem("userId", newUser.id);

    const { password, ...safeUser } = newUser;

    setUser(safeUser);

    return safeUser;
  };

  
  const logout = () => {
    localStorage.removeItem("userId");
    setUser(null);
  };

  
  const isAuthenticated = () => {
    return Boolean(user);
  };

  
  const fetchCurrentUser = async () => {
    const id = localStorage.getItem("userId");

    if (!id) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const currentUser = await getUserById(id);

      const { password, ...safeUser } = currentUser;

      setUser(safeUser);
    } catch (error) {
      localStorage.removeItem("userId");
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  
  const checkUsernameExists = async (username) => {
    return await checkUsername(username);
  };

  
  useEffect(() => {
    fetchCurrentUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
        fetchCurrentUser,
        checkUsername: checkUsernameExists,
        checkEmail
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => {
  return useContext(AuthContext);
};

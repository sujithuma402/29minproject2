import { createContext, useState } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userToken, setUserToken] = useState(null);

  const login = () => {
    setIsLoggedIn(true);
    setUserToken('dummy-jwt-token-12345');
  };
 
  const logout = () => {
    setIsLoggedIn(false);
    setUserToken(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, userToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
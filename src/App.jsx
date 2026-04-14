import { useContext } from 'react';
import { AuthProvider, AuthContext } from './authcontext';
import LoginPage from './loginpage';
import Dashboard from './dashboard';

function AppContent() {
  const { isLoggedIn } = useContext(AuthContext);
 
  return (
    <div>
      {isLoggedIn ? <Dashboard /> : <LoginPage />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
export default App;
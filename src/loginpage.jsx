// LoginPage.js - Req 4
import { useContext } from 'react';
import { AuthContext } from './authcontext';

function LoginPage() {
  const { login } = useContext(AuthContext);

  return (
    <div>
      <h1>Login Page</h1>
      <p>You are currently logged out.</p>
      <button onClick={login}>Login</button>
    </div>
  );
}
export default LoginPage;
import { useContext } from 'react';
import { AuthContext } from './authcontext';

function Dashboard() {
 
  const { logout, userToken } = useContext(AuthContext);

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome! You are logged in.</p>
      <p>Token: {userToken}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
export default Dashboard;
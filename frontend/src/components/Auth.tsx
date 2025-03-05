import { useAuth } from "../context/AuthContext";

const Auth = () => {
  const { user, loginWithGoogle, logout } = useAuth();

  return (
    <div>
      {user ? (
        <div>
          <p>Welcome, {user.displayName || user.email}</p>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <button onClick={loginWithGoogle}>Login with Google</button>
      )}
    </div>
  );
};

export default Auth;

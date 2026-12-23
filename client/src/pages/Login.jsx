const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Login() {
  const handleGoogleLogin = () => {
    // This points directly to your Express backend auth route
    window.location.href = `${API_URL}/auth/google`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '100px' }}>
      <h1>FinTrack</h1>
      <p style={{ marginBottom: '20px' }}>Securely manage your portfolio.</p>
      
      <button 
        onClick={handleGoogleLogin}
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
      >
        Sign in with Google
      </button>
    </div>
  );
}
"use client"

import { useState, FormEvent, use } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios'; // <-- Import axios

const LoginPage = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    try {
      const response = await axios.post('/api/login', { email, password });

      // Store the token securely from response.data
      localStorage.setItem('token', response.data.token);
      router.push('/admin/dashboard'); // Redirect to a protected page
    } catch (err: any) {
      // Access the error response from `err.response`
      const errorMessage = err.response?.data?.message || 'Login failed';
      setError(errorMessage);
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        {/* ... form inputs remain the same ... */}
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default LoginPage;
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from 'axios';

interface LoginProps {
  goToReg: () => void;
  goToDash: () => void;
}

export default function Login({ goToReg, goToDash }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleLogin() {
    try {
      const res = await axios.post('http://localhost:3000/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      goToDash(); 
    } catch (err) {
      setError('Sai tài khoản hoặc mật khẩu!');
    }
  }

  return (
    <div className="bg-white shadow-xl p-6 rounded-2xl w-96">
      <h1 className="text-2xl font-bold mb-4 text-center">Đăng nhập</h1>

      <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="mb-3" />
      <Input placeholder="Mật khẩu" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mb-3" />

      {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

      <Button className="w-full mb-3" onClick={handleLogin}>Đăng nhập</Button>
      <Button variant="outline" className="w-full" onClick={goToReg}>Chưa có tài khoản?</Button>
    </div>
  );
}

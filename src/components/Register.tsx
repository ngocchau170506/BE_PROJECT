import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from 'axios';

interface RegisterProps {
  goToLog: () => void;
}


export default function Register({ goToLog }: RegisterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

 async function handleRegister() {
  try {
    await axios.post(
      'http://localhost:5000/auth/register',
      { name, email, password },
      { headers: { 'Content-Type': 'application/json' } } 
    );

    setMsg('Đăng ký thành công! Hãy đăng nhập.');
    setTimeout(goToLog, 1500);
  } catch (err: any) {
    console.error(err.response?.data); 
    setMsg(err.response?.data?.message || 'Đăng ký thất bại, thử lại!');
  }
}


  return (
    <div className="bg-white shadow-xl p-6 rounded-2xl w-96">
      <h1 className="text-2xl font-bold mb-4 text-center">Đăng ký</h1>

      <Input placeholder="Tên" value={name} onChange={(e) => setName(e.target.value)} className="mb-3" />
      <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="mb-3" />
      <Input placeholder="Mật khẩu" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mb-3" />

      {msg && <p className="text-blue-600 text-sm mb-3">{msg}</p>}

      <Button className="w-full mb-3" onClick={handleRegister}>Đăng ký</Button>
      <Button variant="outline" className="w-full" onClick={goToLog}>Đã có tài khoản?</Button>
    </div>
  );
}

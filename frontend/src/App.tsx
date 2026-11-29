import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Users } from './pages/Users';
import { Auth } from './pages/Auth';
import { Messages } from './pages/Messages';
import { Notifications } from './pages/Notifications';
import { Devices } from './pages/Devices';

function App() {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', color: '#0f172a', minHeight: '100vh', background: '#f1f5f9' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/devices" element={<Devices />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

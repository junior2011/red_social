import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/home" className="text-2xl font-bold text-blue-600">RedSocial</Link>

        <div className="flex gap-6 items-center">
          <Link to="/home" className="text-gray-700 hover:text-blue-600">Inicio</Link>
          <Link to="/messages" className="text-gray-700 hover:text-blue-600">Mensajes</Link>

          <div className="relative">
            <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
              <img src={user.avatar || 'https://via.placeholder.com/40'} alt="Avatar" className="w-8 h-8 rounded-full" />
              <span>{user.username}</span>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg p-2">
                <Link to={`/profile/${user.id}`} className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded" onClick={() => setDropdownOpen(false)}>Mi Perfil</Link>
                <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">Cerrar Sesión</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
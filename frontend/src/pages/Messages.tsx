import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../utils/api';

export default function Messages() {
  const [conversations, setConversations] = useState<any[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<any[]>([]);
  const [showUsersList, setShowUsersList] = useState(false);
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchConversations();
    fetchUsers();
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation);
    }
  }, [selectedConversation]);

  const fetchConversations = async () => {
    try {
      const response = await api.get('/messages');
      setConversations(response.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data.filter((u: any) => u.id !== currentUser.id));
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchMessages = async (userId: string) => {
    try {
      const response = await api.get(`/messages/conversation/${userId}`);
      setMessages(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation) return;

    try {
      const response = await api.post('/messages', { receiverId: selectedConversation, content: newMessage });
      setMessages([...messages, response.data]);
      setNewMessage('');
    } catch (error) {
      console.error('Error:', error);
    }
  };

  if (loading) {
    return <><Navbar /><div className="text-center py-8">Cargando...</div></>
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100">
        <div className="max-w-5xl mx-auto py-8 px-4 flex gap-4">
          <div className="w-80 bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
            <div className="p-4 border-b">
              <h2 className="text-xl font-bold text-gray-800">Mensajes</h2>
              <button onClick={() => setShowUsersList(!showUsersList)} className="mt-3 w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">Nuevo Mensaje</button>
            </div>

            {showUsersList && (
              <div className="border-b max-h-64 overflow-y-auto">
                {users.map(user => (
                  <button key={user.id} onClick={() => { setSelectedConversation(user.id); setShowUsersList(false); }} className="w-full px-4 py-3 text-left hover:bg-gray-100 transition border-b">
                    <div className="flex items-center gap-3">
                      <img src={user.avatar || 'https://via.placeholder.com/40'} alt="Avatar" className="w-10 h-10 rounded-full" />
                      <span className="font-medium text-gray-800">{user.username}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}

            <div className="flex-1 overflow-y-auto">
              {conversations.map(conv => {
                const otherUser = conv.senderId === currentUser.id ? conv.sender : conv.sender;
                return (
                  <button key={conv.id} onClick={() => setSelectedConversation(otherUser.id)} className={`w-full px-4 py-3 text-left border-b transition ${selectedConversation === otherUser.id ? 'bg-blue-100' : 'hover:bg-gray-50'}`}>
                    <div className="flex items-center gap-3">
                      <img src={otherUser.avatar || 'https://via.placeholder.com/40'} alt="Avatar" className="w-10 h-10 rounded-full" />
                      <div>
                        <p className="font-medium text-gray-800">{otherUser.username}</p>
                        <p className="text-sm text-gray-500 truncate">{conv.content}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 bg-white rounded-lg shadow-md flex flex-col">
            {selectedConversation ? (
              <>
                <div className="border-b p-4 bg-gray-50">
                  <h3 className="font-bold text-gray-800">{users.find(u => u.id === selectedConversation)?.username}</h3>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-xs px-4 py-2 rounded-lg ${msg.senderId === currentUser.id ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
                        <p>{msg.content}</p>
                        <p className="text-xs opacity-70 mt-1">{new Date(msg.createdAt).toLocaleTimeString()}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendMessage} className="border-t p-4 flex gap-2">
                  <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Escribe un mensaje..." className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium">Enviar</button>
                </form>
              </>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">Selecciona una conversación</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
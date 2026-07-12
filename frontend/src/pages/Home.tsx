import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../utils/api';

interface Post {
  id: string;
  content: string;
  createdAt: string;
  author: { id: string; username: string; avatar?: string; name: string };
  likes: { userId: string }[];
  comments: any[];
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState('');
  const [loading, setLoading] = useState(false);
  const [postLoading, setPostLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await api.get('/posts');
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    setPostLoading(true);
    try {
      const response = await api.post('/posts', { content: newPost });
      setPosts([response.data, ...posts]);
      setNewPost('');
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setPostLoading(false);
    }
  };

  const handleDeletePost = async (postId: string) => {
    try {
      await api.delete(`/posts/${postId}`);
      setPosts(posts.filter(p => p.id !== postId));
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100">
        <div className="max-w-2xl mx-auto py-8 px-4">
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex gap-4">
              <img src={user.avatar || 'https://via.placeholder.com/50'} alt="Avatar" className="w-12 h-12 rounded-full" />
              <form onSubmit={handleCreatePost} className="flex-1">
                <textarea value={newPost} onChange={(e) => setNewPost(e.target.value)} placeholder="¿En qué estás pensando?" className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500" rows={3} />
                <div className="flex justify-end mt-3">
                  <button type="submit" disabled={postLoading || !newPost.trim()} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 transition">
                    {postLoading ? 'Publicando...' : 'Publicar'}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-8 text-gray-500">Cargando posts...</div>
          ) : posts.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No hay posts aún</div>
          ) : (
            <div className="space-y-6">
              {posts.map(post => (
                <div key={post.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-3">
                      <img src={post.author.avatar || 'https://via.placeholder.com/50'} alt="Avatar" className="w-12 h-12 rounded-full" />
                      <div>
                        <h3 className="font-semibold text-gray-800">{post.author.name}</h3>
                        <p className="text-sm text-gray-500">@{post.author.username}</p>
                        <p className="text-xs text-gray-400">{new Date(post.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    {post.author.id === user.id && (
                      <button onClick={() => handleDeletePost(post.id)} className="text-red-500 hover:text-red-700">×</button>
                    )}
                  </div>
                  <p className="text-gray-800 mb-4">{post.content}</p>
                  <div className="flex gap-6 text-gray-500 border-t pt-4">
                    <button className="flex items-center gap-2 hover:text-red-500 transition">❤️ {post.likes.length}</button>
                    <button className="flex items-center gap-2 hover:text-blue-500 transition">💬 {post.comments.length}</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
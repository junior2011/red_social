import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../utils/api';

interface UserProfile {
  id: string;
  username: string;
  name: string;
  bio?: string;
  avatar?: string;
  posts: any[];
  followers: any[];
  following: any[];
}

export default function Profile() {
  const { id } = useParams();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const fetchProfile = async () => {
    try {
      const response = await api.get(`/users/${id}`);
      setProfile(response.data);
      setIsFollowing(response.data.followers.some((f: any) => f.id === currentUser.id));
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollowToggle = async () => {
    try {
      if (isFollowing) {
        await api.post(`/users/${id}/unfollow`);
      } else {
        await api.post(`/users/${id}/follow`);
      }
      setIsFollowing(!isFollowing);
      fetchProfile();
    } catch (error) {
      console.error('Error toggling follow:', error);
    }
  };

  if (loading) {
    return <><Navbar /><div className="text-center py-8">Cargando perfil...</div></>
  }

  if (!profile) {
    return <><Navbar /><div className="text-center py-8">Perfil no encontrado</div></>
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100">
        <div className="max-w-4xl mx-auto py-8 px-4">
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <div className="flex items-start justify-between">
              <div className="flex gap-6">
                <img src={profile.avatar || 'https://via.placeholder.com/150'} alt="Avatar" className="w-32 h-32 rounded-full" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">{profile.name}</h1>
                  <p className="text-xl text-gray-600">@{profile.username}</p>
                  <p className="text-gray-700 mt-2">{profile.bio || 'Sin biografía'}</p>

                  <div className="flex gap-6 mt-4 text-gray-600">
                    <div><span className="font-bold text-gray-800">{profile.posts.length}</span> Posts</div>
                    <div><span className="font-bold text-gray-800">{profile.followers.length}</span> Seguidores</div>
                    <div><span className="font-bold text-gray-800">{profile.following.length}</span> Siguiendo</div>
                  </div>
                </div>
              </div>

              {id !== currentUser.id && (
                <button onClick={handleFollowToggle} className={`px-6 py-2 rounded-lg font-medium transition ${isFollowing ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                  {isFollowing ? 'Dejar de seguir' : 'Seguir'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
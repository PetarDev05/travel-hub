import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User as UserIcon, Mail, Edit2, Save, Heart, Calendar, LogOut } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { useAppContext } from '../components/RootLayout';

export default function Profile() {
  const navigate = useNavigate();
  const { user, setUser, reservations, wishlist, arrangements } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    surname: user?.surname || '',
    email: user?.email || ''
  });

  const reservedArrangements = arrangements.filter(a => reservations.includes(a.id));
  const wishlistArrangements = arrangements.filter(a => wishlist.includes(a.id));

  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSave = () => {
    setUser({
      name: formData.name,
      surname: formData.surname,
      email: formData.email
    });
    setIsEditing(false);
  };

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl text-gray-900">My Profile</h1>
            <button
              onClick={handleLogout}
              className="flex items-center text-red-600 hover:text-red-700"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </button>
          </div>

          <div className="flex items-center mb-8">
            <div className="bg-indigo-600 p-6 rounded-full mr-6">
              <UserIcon className="w-12 h-12 text-white" />
            </div>
            <div>
              <h2 className="text-2xl text-gray-900">{user.name} {user.surname}</h2>
              <p className="text-gray-600 flex items-center mt-1">
                <Mail className="w-4 h-4 mr-2" />
                {user.email}
              </p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl text-gray-900">Personal Information</h3>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center text-indigo-600 hover:text-indigo-700"
                >
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit
                </button>
              ) : (
                <button
                  onClick={handleSave}
                  className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={!isEditing}
                  className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    !isEditing ? 'bg-gray-50' : ''
                  }`}
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Surname</label>
                <input
                  type="text"
                  value={formData.surname}
                  onChange={(e) => setFormData({ ...formData, surname: e.target.value })}
                  disabled={!isEditing}
                  className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    !isEditing ? 'bg-gray-50' : ''
                  }`}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={!isEditing}
                  className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    !isEditing ? 'bg-gray-50' : ''
                  }`}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center mb-6">
            <Calendar className="w-6 h-6 text-indigo-600 mr-2" />
            <h2 className="text-2xl text-gray-900">My Reservations</h2>
          </div>

          {reservedArrangements.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No reservations yet</p>
              <button
                onClick={() => navigate('/arrangements')}
                className="mt-4 text-indigo-600 hover:text-indigo-700"
              >
                Browse offers
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reservedArrangements.map(arrangement => {
                const finalPrice = arrangement.price * (1 - arrangement.discount / 100);
                return (
                  <div key={arrangement.id} className="bg-gray-50 rounded-xl overflow-hidden">
                    <img
                      src={arrangement.image}
                      alt={arrangement.name}
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="text-lg text-gray-900 mb-1">{arrangement.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{arrangement.destination}, {arrangement.country}</p>
                      <p className="text-indigo-600">${finalPrice.toFixed(0)}</p>
                      <button
                        onClick={() => navigate(`/arrangement/${arrangement.id}`)}
                        className="mt-3 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 text-sm"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <Heart className="w-6 h-6 text-red-500 mr-2" />
              <h2 className="text-2xl text-gray-900">My Wishlist</h2>
            </div>
            <button
              onClick={() => navigate('/wishlist')}
              className="text-indigo-600 hover:text-indigo-700"
            >
              View All
            </button>
          </div>

          {wishlistArrangements.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <Heart className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">Your wishlist is empty</p>
              <button
                onClick={() => navigate('/arrangements')}
                className="mt-4 text-indigo-600 hover:text-indigo-700"
              >
                Browse offers
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistArrangements.slice(0, 4).map(arrangement => {
                const finalPrice = arrangement.price * (1 - arrangement.discount / 100);
                return (
                  <div key={arrangement.id} className="bg-gray-50 rounded-xl overflow-hidden">
                    <img
                      src={arrangement.image}
                      alt={arrangement.name}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-3">
                      <h3 className="text-base text-gray-900 mb-1 truncate">{arrangement.name}</h3>
                      <p className="text-indigo-600 text-sm">${finalPrice.toFixed(0)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

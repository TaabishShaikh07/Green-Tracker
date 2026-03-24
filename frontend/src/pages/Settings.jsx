import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Camera, Mail, Shield, Bell, Moon, Sun, CheckCircle, Sparkles } from 'lucide-react';

const Settings = () => {
  const { user, updateProfile, theme, toggleTheme, animatedBg, toggleAnimatedBg } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(user?.avatar || null);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [appNotifs, setAppNotifs] = useState(true);
  const [visibility, setVisibility] = useState(true);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    
    const formData = new FormData();
    formData.append('name', name);
    if (image) formData.append('image', image);

    try {
      const response = await api.put('/update-profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setIsEditing(false);
    } catch (err) {
      setMessage({ type: 'error', text: err });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ml-72 p-8 min-h-screen bg-sky-50/50">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-primary-900 tracking-tight">Settings</h1>
        <p className="text-primary-700/70 font-medium text-lg mt-1">Manage your preferences and privacy.</p>
      </header>

      {message.text && (
        <div className={`mb-8 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 ${
          message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
        }`}>
          {message.type === 'success' ? <CheckCircle size={20} /> : <Shield size={20} />}
          <p className="font-bold text-sm">{message.text}</p>
        </div>
      )}

      <div className="space-y-8 max-w-4xl">
        {/* User Profile Section */}
        <section className="bg-white p-8 rounded-[2.5rem] shadow-eco border border-primary-50">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative group">
              <div className="w-32 h-32 rounded-full bg-primary-100 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
                {imagePreview ? (
                  <img src={imagePreview} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <User size={64} className="text-primary-400" />
                )}
              </div>
              <label className="absolute bottom-0 right-0 bg-primary-600 text-white p-2.5 rounded-full shadow-lg hover:bg-primary-700 transition-all cursor-pointer">
                <Camera size={18} />
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
              </label>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              {isEditing ? (
                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="text-2xl font-black text-primary-900 bg-primary-50 px-4 py-2 rounded-xl border-2 border-primary-200 outline-none focus:border-primary-500 transition-all"
                  />
                  <div className="flex items-center justify-center md:justify-start gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-primary-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-primary-700 transition-all disabled:opacity-50"
                    >
                      {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="bg-gray-100 text-gray-600 px-6 py-2 rounded-xl font-bold hover:bg-gray-200 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <h2 className="text-3xl font-black text-primary-900">{user?.name}</h2>
                  <p className="text-gray-500 font-medium flex items-center justify-center md:justify-start gap-2 mt-1">
                    <Mail size={16} /> {user?.email}
                  </p>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="mt-4 bg-primary-50 text-primary-600 px-6 py-2 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-primary-100 transition-all border border-primary-100"
                  >
                    Edit Profile
                  </button>
                </>
              )}
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* General Settings */}
          <section className="bg-white p-8 rounded-[2.5rem] shadow-eco border border-primary-50">
            <h2 className="text-xl font-black text-primary-900 mb-6 flex items-center gap-2">
              <Shield size={24} className="text-primary-500" /> General
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Display Name</label>
                <p className="font-bold text-primary-900 px-4 py-3 bg-primary-50/50 rounded-xl border border-primary-50">{user?.name}</p>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Email Address</label>
                <p className="font-bold text-primary-900 px-4 py-3 bg-primary-50/50 rounded-xl border border-primary-50">{user?.email}</p>
              </div>
            </div>
          </section>

          {/* Appearance */}
          <section className="bg-white p-8 rounded-[2.5rem] shadow-eco border border-primary-50">
            <h2 className="text-xl font-black text-primary-900 mb-6 flex items-center gap-2">
              {theme === 'dark' ? <Moon size={24} className="text-primary-500" /> : <Sun size={24} className="text-primary-500" />} 
              Appearance
            </h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-primary-900">Dark Mode</p>
                  <p className="text-xs text-gray-400 mt-1">Enable a darker theme for the app.</p>
                </div>
                <label className="inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only" checked={theme === 'dark'} onChange={toggleTheme} />
                  <div className={`w-14 h-7 rounded-full transition-colors relative ${theme === 'dark' ? 'bg-primary-600' : 'bg-gray-200'}`}>
                    <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow transform transition-transform ${theme === 'dark' ? 'translate-x-7' : ''}`}></div>
                  </div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-primary-900 flex items-center gap-2"><Sparkles size={18} className="text-amber-500" /> Eco Animated Background</p>
                  <p className="text-xs text-gray-400 mt-1">Beautiful gradient motion behind your dashboard.</p>
                </div>
                <label className="inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only" checked={animatedBg} onChange={toggleAnimatedBg} />
                  <div className={`w-14 h-7 rounded-full transition-colors relative ${animatedBg ? 'bg-primary-600' : 'bg-gray-200'}`}>
                    <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow transform transition-transform ${animatedBg ? 'translate-x-7' : ''}`}></div>
                  </div>
                </label>
              </div>
              <div className="flex items-center justify-between opacity-50">
                <div>
                  <p className="font-bold text-primary-900">Compact Sidebar</p>
                  <p className="text-xs text-gray-400 mt-1">Reduce the width of the navigation.</p>
                </div>
                <input type="checkbox" disabled className="w-5 h-5 accent-primary-600" />
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section className="bg-white p-8 rounded-[2.5rem] shadow-eco border border-primary-50">
            <h2 className="text-xl font-black text-primary-900 mb-6 flex items-center gap-2">
              <Bell size={24} className="text-primary-500" /> Notifications
            </h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-primary-900">Email Alerts</p>
                  <p className="text-xs text-gray-400 mt-1">Weekly eco-impact summaries.</p>
                </div>
                <input type="checkbox" checked={emailNotifs} onChange={() => setEmailNotifs(!emailNotifs)} className="w-5 h-5 accent-primary-600" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-primary-900">App Alerts</p>
                  <p className="text-xs text-gray-400 mt-1">Instant updates on verified actions.</p>
                </div>
                <input type="checkbox" checked={appNotifs} onChange={() => setAppNotifs(!appNotifs)} className="w-5 h-5 accent-primary-600" />
              </div>
            </div>
          </section>

          {/* Privacy */}
          <section className="bg-white p-8 rounded-[2.5rem] shadow-eco border border-primary-50">
            <h2 className="text-xl font-black text-primary-900 mb-6 flex items-center gap-2">
              <Shield size={24} className="text-primary-500" /> Privacy
            </h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-primary-900">Account Visibility</p>
                  <p className="text-xs text-gray-400 mt-1">Appear on community leaderboards.</p>
                </div>
                <label className="inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only" checked={visibility} onChange={() => setVisibility(!visibility)} />
                  <div className={`w-14 h-7 rounded-full transition-colors relative ${visibility ? 'bg-primary-600' : 'bg-gray-200'}`}>
                    <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow transform transition-transform ${visibility ? 'translate-x-7' : ''}`}></div>
                  </div>
                </label>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Settings;


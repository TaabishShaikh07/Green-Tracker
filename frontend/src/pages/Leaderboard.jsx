import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Trophy, Medal, Star, Crown, TrendingUp, Leaf } from 'lucide-react';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        const response = await api.get('/leaders');
        setLeaders(response.data);
      } catch (error) {
        console.error('Error fetching leaders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaders();
  }, []);

  return (
    <div className="ml-72 p-8 min-h-screen bg-sky-50/50">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-primary-900 tracking-tight">Eco <span className="text-primary-600">Leaderboard</span></h1>
        <p className="text-primary-700/70 font-medium text-lg mt-1">Celebrating our top environmental warriors.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        {loading ? (
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-8 items-end pb-10 animate-pulse">
            <div className="h-48 bg-white/50 rounded-[2.5rem] border border-primary-50 shadow-sm"></div>
            <div className="h-64 bg-primary-100 rounded-[3rem] border border-primary-100 shadow-sm"></div>
            <div className="h-40 bg-white/50 rounded-[2.5rem] border border-primary-50 shadow-sm"></div>
          </div>
        ) : leaders.length >= 3 ? (
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6 items-end pb-10">
            {/* 2nd Place */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-eco border border-primary-50 text-center order-2 md:order-1 h-fit transform hover:scale-105 transition-transform">
              <div className="relative w-20 h-20 mx-auto mb-4">
                <div className="absolute -top-2 -right-2 bg-slate-200 p-1.5 rounded-full border-2 border-white shadow-sm">
                  <Medal size={20} className="text-slate-500" />
                </div>
                <div className="w-full h-full bg-slate-50 rounded-full flex items-center justify-center border-4 border-slate-100">
                  <span className="text-2xl font-black text-slate-400">#2</span>
                </div>
              </div>
              <h3 className="text-xl font-black text-primary-900 truncate">{leaders[1].name}</h3>
              <p className="text-primary-600 font-black text-2xl mt-1">{leaders[1].ecoPoints} <span className="text-xs font-bold uppercase">pts</span></p>
            </div>

            {/* 1st Place */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-900 p-10 rounded-[3rem] shadow-xl shadow-primary-200 text-center order-1 md:order-2 transform hover:scale-110 transition-transform relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <Crown size={200} className="absolute -top-10 -right-10 rotate-12" />
              </div>
              <div className="relative w-28 h-28 mx-auto mb-6">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 p-2 rounded-full border-4 border-white shadow-lg animate-bounce-slow">
                  <Crown size={28} className="text-white" fill="white" />
                </div>
                <div className="w-full h-full bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-4 border-white/30">
                  <span className="text-4xl font-black text-white">#1</span>
                </div>
              </div>
              <h3 className="text-2xl font-black text-white truncate">{leaders[0].name}</h3>
              <p className="text-accent-light font-black text-4xl mt-2">{leaders[0].ecoPoints} <span className="text-sm font-bold uppercase">pts</span></p>
              <div className="mt-4 bg-white/20 px-4 py-1.5 rounded-full text-white text-[10px] font-black uppercase tracking-widest mx-auto w-fit">
                Ultimate Warrior
              </div>
            </div>

            {/* 3rd Place */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-eco border border-primary-50 text-center order-3 h-fit transform hover:scale-105 transition-transform">
              <div className="relative w-20 h-20 mx-auto mb-4">
                <div className="absolute -top-2 -right-2 bg-amber-100 p-1.5 rounded-full border-2 border-white shadow-sm">
                  <Medal size={20} className="text-amber-700" />
                </div>
                <div className="w-full h-full bg-amber-50 rounded-full flex items-center justify-center border-4 border-amber-50">
                  <span className="text-2xl font-black text-amber-600">#3</span>
                </div>
              </div>
              <h3 className="text-xl font-black text-primary-900 truncate">{leaders[2].name}</h3>
              <p className="text-primary-600 font-black text-2xl mt-1">{leaders[2].ecoPoints} <span className="text-xs font-bold uppercase">pts</span></p>
            </div>
          </div>
        ) : null}

        {/* Full Rankings Table */}
        <div className="lg:col-span-3 bg-white rounded-[2.5rem] shadow-eco border border-primary-50 overflow-hidden">
          <div className="p-8 border-b border-primary-50 flex items-center justify-between bg-primary-50/50">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-100 rounded-xl text-primary-600">
                <TrendingUp size={24} />
              </div>
              <h2 className="text-2xl font-black text-primary-900">Global Rankings</h2>
            </div>
            <div className="text-xs font-black text-primary-400 uppercase tracking-widest">Updated 5m ago</div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-primary-50/30 text-primary-400 text-[10px] uppercase tracking-[0.2em] font-black">
                  <th className="px-8 py-4">Rank</th>
                  <th className="px-8 py-4">Warrior</th>
                  <th className="px-8 py-4">Eco Points</th>
                  <th className="px-8 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary-50">
                {leaders.length > 0 ? (
                  leaders.map((leader, index) => (
                    <tr key={leader.id} className="hover:bg-primary-50/20 transition-colors group">
                      <td className="px-8 py-6">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black ${
                          index === 0 ? 'bg-amber-100 text-amber-600' :
                          index === 1 ? 'bg-slate-100 text-slate-500' :
                          index === 2 ? 'bg-orange-100 text-orange-600' :
                          'bg-gray-50 text-gray-400'
                        }`}>
                          {index + 1}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center font-bold text-primary-600 uppercase">
                            {leader.name.charAt(0)}
                          </div>
                          <span className="font-bold text-primary-900">{leader.name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="font-black text-primary-600">{leader.ecoPoints.toLocaleString()} pts</span>
                      </td>
                      <td className="px-8 py-6">
                        {index < 5 && (
                          <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1 rounded-full w-fit">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-[10px] font-black uppercase tracking-widest">Eco Active</span>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-8 py-20 text-center">
                      <Trophy size={64} className="mx-auto text-gray-200 mb-4" />
                      <p className="text-gray-400 font-black text-xl italic uppercase tracking-widest">No content available yet</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;

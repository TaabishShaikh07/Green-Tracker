import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Gift, Award, CheckCircle, ShoppingBag, Sparkles, X } from 'lucide-react';

const Rewards = () => {
  const { user, updateUserPoints } = useAuth();
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [redeemingId, setRedeemingId] = useState(null);
  const [selectedReward, setSelectedReward] = useState(null);
  const [claimStatus, setClaimStatus] = useState('idle'); // 'idle', 'claiming', 'success'

  useEffect(() => {
    const fetchRewards = async () => {
      try {
        const response = await api.get('/rewards');
        setRewards(response.data);
      } catch (error) {
        console.error('Error fetching rewards:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRewards();
  }, []);

  const handleClaim = async () => {
    if (!selectedReward) return;
    
    if (user.ecoPoints < selectedReward.points) {
      setMessage({ type: 'error', text: 'Not enough eco points.' });
      return;
    }

    setClaimStatus('claiming');
    setRedeemingId(selectedReward.id);
    try {
      const response = await api.post('/rewards/redeem', { rewardId: selectedReward.id });
      if (response.data.success) {
        setClaimStatus('success');
        updateUserPoints(response.data.newPoints);
        setTimeout(() => {
          setSelectedReward(null);
          setClaimStatus('idle');
          setMessage({ type: 'success', text: 'Reward claimed successfully!' });
        }, 2000);
      } else {
        setClaimStatus('idle');
        setMessage({ type: 'error', text: response.data.message || 'Error claiming reward' });
      }
    } catch (error) {
      setClaimStatus('idle');
      setMessage({ type: 'error', text: error.response?.data?.message || 'Error claiming reward' });
    } finally {
      setRedeemingId(null);
    }
  };

  return (
    <div className="ml-72 p-8 min-h-screen bg-sky-50/50">
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-primary-900 tracking-tight">Eco <span className="text-primary-600">Rewards</span></h1>
          <p className="text-primary-700/70 font-medium text-lg mt-1">Trade your hard-earned points for planet-friendly perks.</p>
        </div>
        <div className="bg-gradient-to-br from-primary-600 to-primary-900 text-white px-8 py-5 rounded-[2rem] shadow-xl shadow-primary-200 flex items-center gap-4 relative overflow-hidden group">
          <div className="absolute -right-2 -bottom-2 text-white/10 group-hover:scale-125 transition-transform duration-500">
            <Award size={80} />
          </div>
          <div className="relative z-10">
            <p className="text-[10px] text-primary-200 uppercase font-black tracking-[0.2em] mb-1">Your Balance</p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black">{user?.ecoPoints || 0}</span>
              <span className="text-xs font-bold text-primary-300">pts</span>
            </div>
          </div>
        </div>
      </header>

      {message.text && (
        <div className={`mb-10 p-5 rounded-2xl flex items-center gap-3 animate-in zoom-in duration-300 max-w-2xl ${
          message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
        }`}>
          {message.type === 'success' ? <CheckCircle size={24} /> : <Gift size={24} />}
          <p className="font-bold">{message.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          [1,2,3].map(i => <div key={i} className="h-80 bg-white/50 rounded-[2.5rem] animate-pulse"></div>)
        ) : rewards.length > 0 ? (
          rewards.map((reward) => (
            <div 
              key={reward.id} 
              onClick={() => setSelectedReward(reward)}
              className="bg-white rounded-[2.5rem] shadow-eco border border-primary-50 overflow-hidden group hover:shadow-eco-hover transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
            >
              <div className="h-56 bg-primary-50 flex items-center justify-center text-primary-400 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-100/50 to-transparent"></div>
                <ShoppingBag size={80} className="relative z-10 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500" />
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full font-black text-sm text-primary-900 border border-primary-100 shadow-sm z-20">
                  {reward.points} <span className="text-[10px] text-primary-500">PTS</span>
                </div>
                {reward.points > 400 && (
                  <div className="absolute top-6 left-6 bg-amber-400 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1 shadow-lg z-20">
                    <Sparkles size={12} fill="white" /> Premium
                  </div>
                )}
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-black text-primary-900 mb-3 group-hover:text-primary-600 transition-colors">{reward.name}</h3>
                <p className="text-sm text-gray-500 mb-8 leading-relaxed font-medium line-clamp-2">{reward.description}</p>
                <div className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest text-center transition-all duration-300 ${
                  user.ecoPoints < reward.points
                    ? 'bg-gray-100 text-gray-400' 
                    : 'bg-primary-600 text-white shadow-lg shadow-primary-100 group-hover:bg-primary-700'
                }`}>
                  {user.ecoPoints < reward.points ? 'Need More Points' : 'View Details'}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <Gift size={64} className="mx-auto text-gray-200 mb-4" />
            <p className="text-gray-400 font-black text-xl italic uppercase tracking-widest">No rewards available yet</p>
          </div>
        )}
      </div>

      {/* Reward Modal */}
      {selectedReward && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-primary-900/40 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setSelectedReward(null)}
          ></div>
          <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-lg relative z-10 overflow-hidden animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setSelectedReward(null)}
              className="absolute top-6 right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors z-20"
            >
              <X size={20} className="text-gray-500" />
            </button>
            
            <div className="h-48 bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white relative">
              <ShoppingBag size={80} className="relative z-10" />
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <Sparkles size={200} className="absolute -top-10 -right-10" />
              </div>
            </div>

            <div className="p-10 text-center">
              <h2 className="text-3xl font-black text-primary-900 mb-2">{selectedReward.name}</h2>
              <div className="inline-flex items-center gap-2 bg-primary-50 px-4 py-1.5 rounded-full mb-6">
                <Award size={16} className="text-primary-600" />
                <span className="text-sm font-black text-primary-700 uppercase tracking-widest">{selectedReward.points} Points Required</span>
              </div>
              <p className="text-gray-500 font-medium leading-relaxed mb-10">
                {selectedReward.description}
              </p>

              <button
                onClick={handleClaim}
                disabled={user.ecoPoints < selectedReward.points || claimStatus !== 'idle'}
                className={`w-full py-5 rounded-2xl font-black text-lg uppercase tracking-widest shadow-xl transition-all duration-300 transform active:scale-95 ${
                  claimStatus === 'success'
                    ? 'bg-green-500 text-white'
                    : user.ecoPoints < selectedReward.points || claimStatus === 'claiming'
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-primary-600 to-primary-800 text-white shadow-primary-200 hover:shadow-primary-300 hover:-translate-y-1'
                }`}
              >
                {claimStatus === 'claiming' ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Claiming...</span>
                  </div>
                ) : claimStatus === 'success' ? (
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle size={24} />
                    <span>Done!</span>
                  </div>
                ) : (user.ecoPoints < selectedReward.points ? 'Insufficient Points' : 'Claim Reward Now')}
              </button>
              
              {user.ecoPoints < selectedReward.points && (
                <p className="mt-4 text-xs font-bold text-red-500 uppercase tracking-widest">
                  You need {selectedReward.points - user.ecoPoints} more points
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Rewards;

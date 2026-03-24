import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Leaf, Award, TrendingUp, History, Zap, Droplets, Wind, Star, CheckCircle, AlertCircle, X, Check, Flame } from 'lucide-react';
import EcoTip from '../components/EcoTip';
import ProgressBar from '../components/ProgressBar';
import Achievements from '../components/Achievements';
import StreakTracker from '../components/StreakTracker';

const QuizModal = ({ isOpen, onClose, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0); // 0: start, 1: quiz, 2: result, 3: success
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);

  const questions = [
    {
      q: "What gas is mainly responsible for global warming?",
      options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
      a: 1
    },
    {
      q: "Which activity saves the most water?",
      options: ["Short showers", "Washing car daily", "Leaving tap open", "Long baths"],
      a: 0
    },
    {
      q: "Which transport is most eco-friendly?",
      options: ["Bicycle", "Diesel Car", "Private Jet", "Motorbike"],
      a: 0
    },
    {
      q: "Trees help reduce:",
      options: ["Oxygen", "CO2", "Water", "Soil"],
      a: 1
    },
    {
      q: "Recycling helps:",
      options: ["Increase waste", "Save resources", "Pollute air", "Waste energy"],
      a: 1
    }
  ];

  const handleAnswer = (index) => {
    if (index === questions[currentQuestion].a) {
      setScore(s => s + 1);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(c => c + 1);
    } else {
      setCurrentStep(2);
    }
  };

  const submitQuiz = async () => {
    setLoading(true);
    try {
      const response = await api.post('/rewards/quiz/submit', { score });
      if (response.data.success) {
        setCurrentStep(3);
        setTimeout(() => {
          onComplete({ ...response.data, lastQuizScore: score });
          // Reset state for next time
          setCurrentStep(0);
          setCurrentQuestion(0);
          setScore(0);
        }, 2000);
      }
    } catch (error) {
      console.error('Error submitting quiz:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-primary-900/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose}></div>
      <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-lg relative z-10 overflow-hidden animate-in zoom-in-95 duration-300">
        <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
          <X size={20} className="text-gray-500" />
        </button>

        <div className="p-10">
          {currentStep === 0 && (
            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-3xl flex items-center justify-center mx-auto mb-6 text-primary-600">
                <Star size={40} fill="currentColor" />
              </div>
              <h2 className="text-3xl font-black text-primary-900 mb-4">Eco Awareness Quiz</h2>
              <p className="text-gray-500 font-medium mb-8 leading-relaxed">
                Test your knowledge and earn bonus eco points! 5 quick questions about our planet.
              </p>
              <button 
                onClick={() => setCurrentStep(1)}
                className="w-full bg-primary-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-primary-700 shadow-xl shadow-primary-100 transition-all transform active:scale-95"
              >
                Start Quiz
              </button>
            </div>
          )}

          {currentStep === 1 && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-400">Question {currentQuestion + 1} of 5</span>
                <div className="flex gap-1">
                  {questions.map((_, i) => (
                    <div key={i} className={`h-1.5 w-6 rounded-full transition-all duration-300 ${i <= currentQuestion ? 'bg-primary-500' : 'bg-primary-100'}`}></div>
                  ))}
                </div>
              </div>
              <h3 className="text-2xl font-black text-primary-900 mb-8 leading-tight">{questions[currentQuestion].q}</h3>
              <div className="space-y-4">
                {questions[currentQuestion].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    className="w-full p-5 bg-primary-50/50 border-2 border-transparent rounded-2xl text-left font-bold text-primary-900 hover:border-primary-500 hover:bg-white transition-all transform active:scale-[0.98]"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="text-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 border-4 border-green-50 shadow-xl">
                <Check size={48} strokeWidth={3} />
              </div>
              <h2 className="text-3xl font-black text-primary-900 mb-2">Quiz Completed!</h2>
              <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-8">Your Score: {score} / 5</p>
              
              <div className="bg-primary-50 rounded-3xl p-6 mb-8 border border-primary-100">
                <p className="text-primary-800 font-bold mb-1">
                  {score >= 4 ? 'Excellent! You are an Eco Expert.' : score >= 3 ? 'Great job! You know your stuff.' : 'Good effort! Keep learning.'}
                </p>
                <p className="text-primary-600 font-black text-2xl">
                  +{score >= 4 ? '30' : score >= 3 ? '15' : '5'} Points
                </p>
              </div>

              <button 
                onClick={submitQuiz}
                disabled={loading}
                className="w-full bg-primary-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-primary-700 shadow-xl shadow-primary-100 transition-all flex items-center justify-center gap-2"
              >
                {loading ? <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin"></div> : 'Claim Bonus Points'}
              </button>
            </div>
          )}

          {currentStep === 3 && (
            <div className="text-center py-10 animate-in zoom-in duration-500">
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-xl shadow-green-100">
                <CheckCircle size={64} />
              </div>
              <h2 className="text-3xl font-black text-primary-900 mb-2">Success!</h2>
              <p className="text-gray-500 font-medium">Your bonus points have been added to your dashboard.</p>
              <div className="mt-8 flex items-center justify-center gap-2 text-green-600 font-black uppercase tracking-widest text-sm">
                <Check size={20} strokeWidth={3} />
                <span>Quiz Successfully Attempted</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { user, updateUserPoints } = useAuth();
  const [recentActions, setRecentActions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [stats, setStats] = useState({ waterSaved: '0', energyOffset: '0', co2Reduced: '0.0' });
  const [error, setError] = useState(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [quizMessage, setQuizMessage] = useState(null);
  const [streak, setStreak] = useState(0);

  const achievements = [
    { name: 'Seed Sower', icon: <Star className="text-yellow-500" />, desc: 'Plant 1st Tree' },
    { name: 'Eco Warrior', icon: <Award className="text-primary-500" />, desc: '1000 Points' },
    { name: 'Zero Waster', icon: <CheckCircle className="text-sky-500" />, desc: 'Recycle 5kg' },
  ];

  useEffect(() => {
    const fetchDashboardData = async () => {
      // Ensure currentUser is fully loaded before fetching
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Fetch user document for latest ecoPoints and cumulative totals
        // Using a try-catch specifically for the user fetch to avoid breaking the whole dashboard
        let userData = user;
        try {
          const userResponse = await api.get(`/me`);
          userData = userResponse.data.user || user;
        } catch (uErr) {
          console.error('Error fetching profile:', uErr);
        }

        // Fetch actions
        const response = await api.get(`/actions/${user.id}`);
        const actions = Array.isArray(response.data) ? response.data : [];
        setRecentActions(actions);
        
        // Calculate streak
        const sortedActions = actions.sort((a, b) => new Date(b.date) - new Date(a.date));
        let currentStreak = 0;
        if (sortedActions.length > 0) {
          let lastActionDate = new Date(sortedActions[0].date);
          lastActionDate.setHours(0, 0, 0, 0); // Normalize to start of day
          
          let today = new Date();
          today.setHours(0, 0, 0, 0);

          // If the most recent action was today, start streak from today
          if (lastActionDate.getTime() === today.getTime()) {
            currentStreak = 1;
            let checkDate = new Date(today);
            for (let i = 1; i < sortedActions.length; i++) {
              checkDate.setDate(checkDate.getDate() - 1); // Go back one day
              let actionDay = new Date(sortedActions[i].date);
              actionDay.setHours(0, 0, 0, 0);
              if (actionDay.getTime() === checkDate.getTime()) {
                currentStreak++;
              } else if (actionDay.getTime() < checkDate.getTime()) {
                break; // Gap in streak
              }
            }
          } else {
            // If last action was yesterday, start streak from yesterday
            let yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);
            if (lastActionDate.getTime() === yesterday.getTime()) {
              currentStreak = 1;
              let checkDate = new Date(yesterday);
              for (let i = 1; i < sortedActions.length; i++) {
                checkDate.setDate(checkDate.getDate() - 1);
                let actionDay = new Date(sortedActions[i].date);
                actionDay.setHours(0, 0, 0, 0);
                if (actionDay.getTime() === checkDate.getTime()) {
                  currentStreak++;
                } else if (actionDay.getTime() < checkDate.getTime()) {
                  break;
                }
              }
            }
          }
        }
        setStreak(currentStreak);
        
        // Calculate dynamic totals from actions safely
        const water = actions.reduce((sum, a) => sum + (Number(a.waterSaved) || 0), 0);
        const energy = actions.reduce((sum, a) => sum + (Number(a.energySaved) || 0), 0);
        const co2 = actions.reduce((sum, a) => sum + (Number(a.co2Reduced) || 0), 0);

        setStats({
          waterSaved: (userData.totalWaterSaved || water).toLocaleString(),
          energyOffset: (userData.totalEnergySaved || energy).toLocaleString(),
          co2Reduced: (userData.totalCO2Reduced || co2).toFixed(1)
        });

      } catch (error) {
        // Log error in console only as requested
        console.error('Firestore fetch failed:', error);
        // Show friendly UI message instead of raw server error
        setError('No activity yet. Start by logging an eco action.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user?.id]);

  const handleQuizComplete = (data) => {
    setIsQuizOpen(false);
    updateUserPoints(data.newPoints, { lastQuizScore: data.lastQuizScore });
    setQuizMessage(data.message);
    setTimeout(() => setQuizMessage(null), 5000);
  };

  const filteredActions = recentActions.filter((a) =>
    filter === 'all' ? true : filter === 'verified' ? a.status === 'verified' : a.status !== 'verified'
  );
  const totalActions = recentActions.length;
  const verifiedCount = recentActions.filter((a) => a.status === 'verified').length;
  const verifiedRate = totalActions ? Math.round((verifiedCount / totalActions) * 100) : 0;
  const pointsGained = recentActions.reduce((sum, a) => sum + (a.points || 0), 0);
  
  // Display only the last 5 for history
  const historyDisplay = filteredActions.slice(0, 5);
  const typeIcon = (type = '') => {
    const t = type.toLowerCase();
    if (t.includes('energy')) return <Zap size={20} />;
    if (t.includes('water')) return <Droplets size={20} />;
    return <Leaf size={20} />;
  };

  return (
    <div className="ml-72 p-8 min-h-screen bg-sky-50/50">
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-primary-900 tracking-tight">
            Hello, <span className="text-primary-600">{user?.name}</span>! 🌿
          </h1>
          <p className="text-primary-700/70 font-medium text-lg mt-1">Ready to make an impact today?</p>
        </div>
        <div className="bg-white/80 backdrop-blur-md p-1 px-4 rounded-full border border-primary-100 shadow-sm flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-semibold text-primary-800">Live Status: Eco Active</span>
        </div>
      </header>

      <div className="mb-8">
        <EcoTip />
      </div>

      {quizMessage && (
        <div className="mb-8 p-4 bg-green-50 border border-green-100 rounded-2xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-500">
          <CheckCircle className="text-green-500" />
          <p className="text-green-800 font-bold">{quizMessage}</p>
        </div>
      )}

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-6 rounded-3xl shadow-eco text-white transform hover:scale-105 transition-transform duration-300 hover:shadow-lg">
          <div className="bg-white/20 p-3 rounded-2xl w-fit mb-4">
            <Leaf size={28} />
          </div>
          <p className="text-primary-100 font-medium uppercase tracking-wider text-xs">Total Eco Points</p>
          <p className="text-4xl font-black mt-1">{user?.ecoPoints || 0}</p>
          <div className="mt-4">
            <ProgressBar value={user?.ecoPoints || 0} max={1000} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-eco border border-primary-50/50 transform hover:scale-105 transition-transform duration-300 hover:shadow-lg">
          <div className="bg-sky-100 text-sky-600 p-3 rounded-2xl w-fit mb-4">
            <Droplets size={28} />
          </div>
          <p className="text-gray-500 font-medium uppercase tracking-wider text-xs">Water Saved</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{stats.waterSaved} <span className="text-lg font-medium text-gray-400">L</span></p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-eco border border-primary-50/50 transform hover:scale-105 transition-transform duration-300 hover:shadow-lg">
          <div className="bg-amber-100 text-amber-600 p-3 rounded-2xl w-fit mb-4">
            <Zap size={28} />
          </div>
          <p className="text-gray-500 font-medium uppercase tracking-wider text-xs">Energy Offset</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{stats.energyOffset} <span className="text-lg font-medium text-gray-400">kWh</span></p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-eco border border-primary-50/50 transform hover:scale-105 transition-transform duration-300 hover:shadow-lg">
          <div className="bg-primary-100 text-primary-600 p-3 rounded-2xl w-fit mb-4">
            <Wind size={28} />
          </div>
          <p className="text-gray-500 font-medium uppercase tracking-wider text-xs">CO2 Reduced</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{stats.co2Reduced} <span className="text-lg font-medium text-gray-400">kg</span></p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Recent Actions */}
        <section className="lg:col-span-2 bg-white/70 backdrop-blur-xl p-8 rounded-[2rem] shadow-eco border border-white">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-100 rounded-lg text-primary-600">
                <History size={24} />
              </div>
              <h2 className="text-2xl font-black text-primary-900">Your Impact History</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                  filter === 'all' ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-primary-600 border-primary-100'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('verified')}
                className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                  filter === 'verified' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-green-600 border-primary-100'
                }`}
              >
                Verified
              </button>
              <button
                onClick={() => setFilter('pending')}
                className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                  filter === 'pending' ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-amber-600 border-primary-100'
                }`}
              >
                Pending
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-primary-50 rounded-2xl border border-primary-100">
              <p className="text-[10px] font-black uppercase tracking-widest text-primary-400">Actions</p>
              <p className="text-2xl font-black text-primary-900">{totalActions}</p>
            </div>
            <div className="p-4 bg-green-50 rounded-2xl border border-green-100">
              <p className="text-[10px] font-black uppercase tracking-widest text-green-600">Verified Rate</p>
              <p className="text-2xl font-black text-green-700">{verifiedRate}%</p>
            </div>
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
              <p className="text-[10px] font-black uppercase tracking-widest text-amber-600">Points Gained</p>
              <p className="text-2xl font-black text-amber-700">{pointsGained}</p>
            </div>
          </div>
          
          {loading ? (
            <div className="space-y-4 animate-pulse">
              {[1,2,3].map(i => <div key={i} className="h-20 bg-gray-100 rounded-2xl"></div>)}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle size={40} className="text-red-300" />
              </div>
              <p className="text-red-600 font-medium">{error}</p>
            </div>
          ) : historyDisplay.length > 0 ? (
            <div className="space-y-4">
              {historyDisplay.map((action) => (
                <div key={action.id} className="group flex items-center justify-between p-5 bg-white border border-primary-50 rounded-2xl hover:border-primary-200 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary-50 rounded-xl text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                      {typeIcon(action.actionType)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-lg">{action.actionType}</p>
                      <p className="text-sm text-gray-500 flex items-center gap-1 font-medium">
                        {new Date(action.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-primary-600 font-black text-xl">+{action.pointsEarned}</p>
                    <span className={`text-[10px] uppercase font-black tracking-widest px-3 py-1 rounded-full ${
                      action.status === 'verified' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {action.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="bg-primary-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf size={40} className="text-primary-300" />
              </div>
              <p className="text-gray-400 font-medium italic uppercase tracking-widest text-xs font-black">No eco actions yet. Start logging actions to earn points!</p>
              <div className="mt-6">
                <a href="/log-action" className="inline-block bg-primary-600 text-white px-6 py-3 rounded-2xl font-black text-sm hover:bg-primary-700 transition-colors">
                  Log an Action
                </a>
              </div>
            </div>
          )}
        </section>

        {/* Right Column: Challenges & Badges */}
        <div className="space-y-8">
          {/* Quiz Score Card */}
          <section className="bg-white p-8 rounded-[2rem] shadow-eco border border-primary-50">
            <h2 className="text-xl font-black text-primary-900 mb-6 flex items-center gap-2">
              <CheckCircle className="text-primary-600" /> Eco Knowledge
            </h2>
            <div className="bg-primary-50/50 rounded-3xl p-6 border border-primary-100">
              <p className="text-[10px] font-black uppercase tracking-widest text-primary-400 mb-1">Last Quiz Score</p>
              <p className="text-2xl font-black text-primary-900 mb-4">
                {user?.lastQuizScore !== undefined ? `${user.lastQuizScore} / 5` : 'Not Attempted'}
              </p>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${user?.lastQuizScore !== undefined ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <span className="text-[10px] font-black uppercase text-gray-500">
                  {user?.lastQuizScore !== undefined ? 'Quiz Participation: Completed' : 'Quiz Participation: Not Attempted Yet'}
                </span>
              </div>
            </div>
          </section>

          {/* Achievements Card */}
          <section className="bg-white p-8 rounded-[2rem] shadow-eco border border-primary-50">
            <h2 className="text-xl font-black text-primary-900 mb-6 flex items-center gap-2">
              <Award className="text-amber-500" /> Recent Achievements
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {achievements.map((badge, idx) => (
                <div key={idx} className="flex flex-col items-center group cursor-pointer">
                  <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mb-2 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300 transform group-hover:-translate-y-1">
                    {badge.icon}
                  </div>
                  <p className="text-[10px] font-black uppercase text-center text-gray-500 tracking-tighter">{badge.name}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Streak Tracker Card */}
          {streak > 0 && (
            <section className="bg-white p-8 rounded-[2rem] shadow-eco border border-primary-50">
              <h2 className="text-xl font-black text-primary-900 mb-6 flex items-center gap-2">
                <Flame className="text-orange-500" /> Eco Streak
              </h2>
              <StreakTracker streak={streak} />
            </section>
          )}

          {/* Active Challenge Card */}
          <section className="bg-gradient-to-br from-primary-600 to-primary-900 p-8 rounded-[2rem] shadow-eco text-white relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 opacity-10">
              <Leaf size={200} />
            </div>
            <div className="relative z-10">
              <div className="bg-white/20 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full w-fit mb-4 tracking-widest">
                Active Community Challenge
              </div>
              <h3 className="text-2xl font-black mb-2">Operation Green Earth</h3>
              <p className="text-primary-100 text-sm mb-6 leading-relaxed">Join 2,500 warriors to plant 10k trees. We're almost there!</p>
              
              <div className="mb-2 flex justify-between text-xs font-bold uppercase tracking-wider">
                <span>Progress</span>
                <span>65%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3 mb-6">
                <div className="bg-accent-light h-3 rounded-full shadow-[0_0_15px_rgba(253,224,71,0.5)]" style={{ width: '65%' }}></div>
              </div>
              
              <button 
                onClick={() => setIsQuizOpen(true)}
                className="w-full bg-white text-primary-900 py-3 rounded-2xl font-black text-sm hover:bg-accent-light transition-colors duration-300"
              >
                Participate Now
              </button>
            </div>
          </section>
        </div>
      </div>
      
      <section className="mt-10 bg-white p-8 rounded-[2rem] shadow-eco border border-primary-50">
        <h2 className="text-xl font-black text-primary-900 mb-6 flex items-center gap-2">
          <TrendingUp className="text-primary-600" /> Explore Eco Ideas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-primary-50 rounded-2xl border border-primary-100">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-xl text-primary-600">
                <Leaf size={20} />
              </div>
              <p className="font-bold text-primary-900">Plant a tree near you</p>
            </div>
            <p className="text-sm text-gray-500 mt-2">Log it to earn eco points and badges.</p>
          </div>
          
          <div className="p-6 bg-primary-50 rounded-2xl border border-primary-100">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-xl text-amber-600">
                <Zap size={20} />
              </div>
              <p className="font-bold text-primary-900">Save energy tonight</p>
            </div>
            <p className="text-sm text-gray-500 mt-2">Turn off unused lights and devices.</p>
          </div>
          
          <div className="p-6 bg-primary-50 rounded-2xl border border-primary-100">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-xl text-sky-600">
                <Droplets size={20} />
              </div>
              <p className="font-bold text-primary-900">Reduce water usage</p>
            </div>
            <p className="text-sm text-gray-500 mt-2">Try shorter showers or reuse water wisely.</p>
          </div>
        </div>
        <div className="mt-6 text-center">
          <a href="/log-action" className="inline-block bg-primary-600 text-white px-6 py-3 rounded-2xl font-black text-sm hover:bg-primary-700 transition-colors">
            Log Your First Action
          </a>
        </div>
      </section>

      <div className="mt-8">
        <Achievements actions={recentActions} />
      </div>

      <QuizModal 
        isOpen={isQuizOpen} 
        onClose={() => setIsQuizOpen(false)} 
        onComplete={handleQuizComplete}
      />
    </div>
  );
};

export default Dashboard;

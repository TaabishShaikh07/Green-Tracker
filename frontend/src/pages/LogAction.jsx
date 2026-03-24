import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Camera, MapPin, Trash2, TreePine, Zap, Car, CheckCircle, AlertCircle, Info, TrendingUp, Droplets } from 'lucide-react';

const LogAction = () => {
  const { user, updateUser } = useAuth();
  const [actionType, setActionType] = useState('Tree planting');
  const [points, setPoints] = useState(100);
  const [species, setSpecies] = useState('');
  const [wasteType, setWasteType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [gps, setGps] = useState('');
  const [transportMode, setTransportMode] = useState('Bicycle');
  const [distance, setDistance] = useState('');
  const [fuelType, setFuelType] = useState('Not Applicable');
  const [isEcoFriendly, setIsEcoFriendly] = useState(false);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [cameraOn, setCameraOn] = useState(false);
  const [treeOptions] = useState(["Oak", "Maple", "Banyan", "Neem", "Pine", "Mango", "Peepal", "Coconut"]);
  const [filteredTreeOptions, setFilteredTreeOptions] = useState([]);
  const [showTreeDropdown, setShowTreeDropdown] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const actionOptions = [
    { type: 'Tree planting', points: 50, icon: <TreePine size={28} />, color: 'bg-green-100 text-green-600', border: 'border-green-200' },
    { type: 'Recycling', points: 20, icon: <Trash2 size={28} />, color: 'bg-blue-100 text-blue-600', border: 'border-blue-200' },
    { type: 'Energy saving', points: 30, icon: <Zap size={28} />, color: 'bg-amber-100 text-amber-600', border: 'border-amber-200' },
    { type: 'Transportation', points: 40, icon: <Car size={28} />, color: 'bg-purple-100 text-purple-600', border: 'border-purple-200' },
  ];

  const handleActionSelect = (action) => {
    setActionType(action.type);
    setPoints(action.points);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all required fields
    if (!actionType) {
      setMessage({ type: 'error', text: 'Please select an action type.' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    const formData = new FormData();
    formData.append('actionType', actionType);
    if (species) formData.append('species', species);
    if (wasteType) formData.append('wasteType', wasteType);
    if (quantity) formData.append('quantity', quantity);
    if (gps) formData.append('gps', gps);
    if (image) formData.append('image', image);

    // Add transportation specific fields
    if (actionType === 'Transportation') {
      formData.append('transportMode', transportMode);
      formData.append('distance', distance);
      formData.append('fuelType', fuelType);
      formData.append('isEcoFriendly', isEcoFriendly);
    }

    try {
      const response = await api.post('/actions', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      if (response.data.success) {
        // Show success toast/message
        setMessage({ type: 'success', text: response.data.message || 'Eco action logged successfully!' });

        // Update user context with new points/data
        if (response.data.user) {
          updateUser(response.data.user);
        }
        
        // Reset form fields
        setSpecies('');
        setWasteType('');
        setQuantity('');
        setGps('');
        setDistance('');
        setIsEcoFriendly(false);
        setImage(null);
      } else {
        setMessage({ type: 'error', text: response.data.message || 'Something went wrong' });
      }
    } catch (error) {
      // Show friendly message from backend or fallback
      const errorMsg = error.response?.data?.message || 'Unable to log action. Please try again.';
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let stream;
    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch (err) {
        setMessage({ type: 'error', text: 'Camera access denied or unavailable.' });
        setCameraOn(false);
      }
    };
    if (cameraOn) startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };
  }, [cameraOn]);

  const capturePhoto = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    const width = video.videoWidth || 640;
    const height = video.videoHeight || 480;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, width, height);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], 'evidence.jpg', { type: 'image/jpeg' });
      setImage(file);
      setMessage({ type: 'success', text: 'Photo captured from camera.' });
      setCameraOn(false);
    }, 'image/jpeg', 0.9);
  };

  return (
    <div className="ml-72 p-8 min-h-screen bg-sky-50/50">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-primary-900 tracking-tight">Log Your <span className="text-primary-600">Impact</span></h1>
        <p className="text-primary-700/70 font-medium text-lg mt-1">Every small action contributes to a greener future.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          {/* Action Type Selection */}
          <div className="space-y-4">
            <p className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] ml-1">Select the environmental activity you completed.</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {actionOptions.map((action) => (
                <button
                  key={action.type}
                  type="button"
                  onClick={() => handleActionSelect(action)}
                  className={`flex flex-col items-center p-6 rounded-[2rem] border-2 transition-all duration-300 transform ${
                    actionType === action.type 
                      ? `${action.border} bg-white shadow-eco scale-105` 
                      : 'border-transparent bg-white/50 hover:bg-white'
                  }`}
                >
                  <div className={`p-4 rounded-2xl mb-3 ${action.color}`}>
                    {action.icon}
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest text-center ${actionType === action.type ? 'text-primary-900' : 'text-gray-400'}`}>
                    {action.type.split(' ')[0]}
                  </span>
                  <span className="text-[10px] font-bold text-primary-500 mt-1">+{action.points} pts</span>
                </button>
              ))}
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-eco border border-primary-50 relative">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              {actionOptions.find(a => a.type === actionType)?.icon}
            </div>

            {message.text && (
              <div className={`fixed top-24 right-8 p-4 rounded-2xl flex items-center gap-3 animate-in zoom-in duration-300 ${
                message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
              }`}>
                {message.type === 'success' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
                <p className="font-bold">{message.text}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {actionType === 'Transportation' ? (
                  <>
                    <div className="space-y-2">
                      <label className="block text-sm font-black text-primary-900 uppercase tracking-widest ml-1">Mode of Transport</label>
                      <p className="text-[10px] font-medium text-gray-400 ml-1">Select your travel method.</p>
                      <select
                        value={transportMode}
                        onChange={(e) => setTransportMode(e.target.value)}
                        className="w-full px-6 py-4 bg-primary-50/50 border-2 border-transparent rounded-2xl outline-none focus:border-primary-500 focus:bg-white transition-all font-medium appearance-none"
                      >
                        <option value="Bicycle">Bicycle</option>
                        <option value="Walking">Walking</option>
                        <option value="Public Transport">Public Transport</option>
                        <option value="Electric Vehicle">Electric Vehicle</option>
                        <option value="Carpool">Carpool</option>
                        <option value="Private Car">Private Car</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-black text-primary-900 uppercase tracking-widest ml-1">Distance Travelled (in km)</label>
                      <p className="text-[10px] font-medium text-gray-400 ml-1">Enter approximate distance covered.</p>
                      <input
                        type="number"
                        value={distance}
                        onChange={(e) => setDistance(e.target.value)}
                        placeholder="e.g., 5"
                        className="w-full px-6 py-4 bg-primary-50/50 border-2 border-transparent rounded-2xl outline-none focus:border-primary-500 focus:bg-white transition-all font-medium"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-black text-primary-900 uppercase tracking-widest ml-1">Fuel Type (Optional)</label>
                      <p className="text-[10px] font-medium text-gray-400 ml-1">Vehicle fuel source.</p>
                      <select
                        value={fuelType}
                        onChange={(e) => setFuelType(e.target.value)}
                        className="w-full px-6 py-4 bg-primary-50/50 border-2 border-transparent rounded-2xl outline-none focus:border-primary-500 focus:bg-white transition-all font-medium appearance-none"
                      >
                        <option value="Petrol">Petrol</option>
                        <option value="Diesel">Diesel</option>
                        <option value="Electric">Electric</option>
                        <option value="Hybrid">Hybrid</option>
                        <option value="Not Applicable">Not Applicable</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-primary-50/30 rounded-2xl border border-primary-100">
                      <input
                        type="checkbox"
                        id="eco-toggle"
                        checked={isEcoFriendly}
                        onChange={(e) => setIsEcoFriendly(e.target.checked)}
                        className="w-5 h-5 rounded border-primary-300 text-primary-600 focus:ring-primary-500"
                      />
                      <label htmlFor="eco-toggle" className="text-sm font-bold text-primary-900 cursor-pointer">
                        I chose an eco-friendly option
                      </label>
                    </div>
                  </>
                ) : (
                  <>
                    {actionType === 'Tree planting' && (
                      <div className="space-y-2 relative">
                        <label className="block text-sm font-black text-primary-900 uppercase tracking-widest ml-1">Tree Species</label>
                        <p className="text-[10px] font-medium text-gray-400 ml-1">Briefly explain what you did. Example: Planted 3 trees in my community park.</p>
                        <div className="relative w-full">
                          <input
                            type="text"
                            value={species}
                            onChange={(e) => {
                              const value = e.target.value;
                              setSpecies(value);
                              if (!value) {
                                setFilteredTreeOptions([]);
                                setShowTreeDropdown(false);
                              } else {
                                const filtered = treeOptions.filter(option =>
                                  option.toLowerCase().includes(value.toLowerCase())
                                );
                                setFilteredTreeOptions(filtered);
                                setShowTreeDropdown(true);
                              }
                            }}
                            onFocus={() => species && setShowTreeDropdown(true)}
                            onBlur={() => setTimeout(() => setShowTreeDropdown(false), 200)}
                            placeholder="e.g., Oak, Maple, Banyan"
                            className="w-full px-6 py-4 bg-primary-50/50 border-2 border-transparent rounded-2xl outline-none focus:border-primary-500 focus:bg-white transition-all font-medium"
                          />
                          {showTreeDropdown && (
                            <ul className="absolute left-0 mt-1 w-full bg-[#1f2937] border border-gray-600 rounded-md shadow-lg z-50 max-h-40 overflow-y-auto">
                              {filteredTreeOptions.length > 0 ? (
                                filteredTreeOptions.map((option, index) => (
                                  <li
                                    key={index}
                                    onMouseDown={() => {
                                      setSpecies(option);
                                      setShowTreeDropdown(false);
                                    }}
                                    className="px-3 py-2 hover:bg-green-600 cursor-pointer text-white text-sm"
                                  >
                                    {option}
                                  </li>
                                ))
                              ) : (
                                <li className="px-3 py-2 text-gray-400 text-sm">
                                  No suggestions found
                                </li>
                              )}
                            </ul>
                          )}
                        </div>
                      </div>
                    )}

                    {actionType === 'Recycling' && (
                      <>
                        <div className="space-y-2">
                          <label className="block text-sm font-black text-primary-900 uppercase tracking-widest ml-1">Waste Type</label>
                          <p className="text-[10px] font-medium text-gray-400 ml-1">Type of material recycled.</p>
                          <input
                            type="text"
                            value={wasteType}
                            onChange={(e) => setWasteType(e.target.value)}
                            placeholder="e.g., Plastic, Paper"
                            className="w-full px-6 py-4 bg-primary-50/50 border-2 border-transparent rounded-2xl outline-none focus:border-primary-500 focus:bg-white transition-all font-medium"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block text-sm font-black text-primary-900 uppercase tracking-widest ml-1">Quantity (kg)</label>
                          <p className="text-[10px] font-medium text-gray-400 ml-1">Weight of recycled material.</p>
                          <input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            placeholder="e.g., 2"
                            className="w-full px-6 py-4 bg-primary-50/50 border-2 border-transparent rounded-2xl outline-none focus:border-primary-500 focus:bg-white transition-all font-medium"
                          />
                        </div>
                      </>
                    )}

                    <div className="space-y-2">
                      <label className="block text-sm font-black text-primary-900 uppercase tracking-widest ml-1">GPS Coordinates</label>
                      <p className="text-[10px] font-medium text-gray-400 ml-1">Location of your eco action. <span className="text-primary-500 font-bold italic ml-1">Example: 28.6139, 77.2090</span></p>
                      <div className="relative group">
                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-400 group-focus-within:text-primary-600 transition-colors" size={20} />
                        <input
                          type="text"
                          value={gps}
                          onChange={(e) => setGps(e.target.value)}
                          placeholder="Lat, Long (Optional)"
                          className="w-full pl-14 pr-6 py-4 bg-primary-50/50 border-2 border-transparent rounded-2xl outline-none focus:border-primary-500 focus:bg-white transition-all font-medium"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-black text-primary-900 uppercase tracking-widest ml-1">Impact Metrics</label>
                      <p className="text-[10px] font-medium text-gray-400 ml-1">Estimated environmental impact.</p>
                      <div className="grid grid-cols-3 gap-2">
                        <div className="space-y-1">
                          <p className="text-[9px] font-black uppercase text-sky-600 ml-1">Water (L)</p>
                          <input type="number" readOnly value={0} className="w-full px-3 py-2 bg-sky-50 border border-sky-100 rounded-lg text-xs font-bold text-sky-700 outline-none" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-[9px] font-black uppercase text-amber-600 ml-1">Energy (kWh)</p>
                          <input type="number" readOnly value={actionType.toLowerCase().includes('energy') ? 10 : (actionType.toLowerCase().includes('recycling') ? 5 : 0)} className="w-full px-3 py-2 bg-amber-50 border border-amber-100 rounded-lg text-xs font-bold text-amber-700 outline-none" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-[9px] font-black uppercase text-primary-600 ml-1">CO2 (kg)</p>
                          <input type="number" readOnly value={actionType.toLowerCase().includes('tree') ? 5 : (actionType.toLowerCase().includes('recycling') ? 2 : 0)} className="w-full px-3 py-2 bg-primary-50 border border-primary-100 rounded-lg text-xs font-bold text-primary-700 outline-none" />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div className="space-y-2">
                  <label className="block text-sm font-black text-primary-900 uppercase tracking-widest ml-1">Verification Photo</label>
                  <p className="text-[10px] font-medium text-gray-400 ml-1">Upload or capture a photo as evidence.</p>
                  <div className="relative space-y-3">
                    <div className="flex items-center gap-3">
                      <input
                        type="file"
                        onChange={(e) => setImage(e.target.files[0])}
                        className="hidden"
                        id="photo-upload"
                        accept="image/*"
                      />
                      <label
                        htmlFor="photo-upload"
                        className="flex items-center justify-center gap-3 flex-1 px-6 py-4 border-2 border-dashed border-primary-200 rounded-2xl cursor-pointer hover:border-primary-500 hover:bg-primary-50 transition-all text-primary-600 font-bold"
                      >
                        <Camera size={20} />
                        <span className="truncate">{image ? image.name : 'Choose Evidence Photo'}</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setCameraOn((v) => !v)}
                        className={`px-4 py-3 rounded-2xl font-black text-sm transition-colors ${
                          cameraOn ? 'bg-red-600 text-white' : 'bg-primary-600 text-white'
                        }`}
                      >
                        {cameraOn ? 'Close Camera' : 'Open Camera'}
                      </button>
                    </div>
                    {cameraOn && (
                      <div className="rounded-2xl overflow-hidden border border-primary-100 bg-black/5">
                        <video ref={videoRef} className="w-full max-h-64 bg-black" playsInline />
                        <div className="p-3 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={capturePhoto}
                            className="px-4 py-2 bg-primary-600 text-white rounded-xl font-black text-sm hover:bg-primary-700"
                          >
                            Capture Photo
                          </button>
                          <span className="text-[10px] uppercase font-black tracking-widest text-primary-400">
                            Live Camera
                          </span>
                        </div>
                        <canvas ref={canvasRef} className="hidden" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary-500 to-primary-700 text-white py-5 rounded-2xl font-black text-lg shadow-lg shadow-primary-200 hover:shadow-xl hover:shadow-primary-300 transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:translate-y-0"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Submitting action...</span>
                  </div>
                ) : 'Submit Action & Earn Points'}
              </button>
            </form>
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2rem] shadow-eco border border-primary-50">
            <h3 className="text-xl font-black text-primary-900 mb-6 flex items-center gap-2">
              <Info className="text-primary-500" /> Why verify?
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-green-100 p-2 h-fit rounded-lg text-green-600 mt-1">
                  <CheckCircle size={16} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">Integrity Matters</p>
                  <p className="text-xs text-gray-500 leading-relaxed mt-1">Verification ensures every point earned reflects a real positive impact on our planet.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-blue-100 p-2 h-fit rounded-lg text-blue-600 mt-1">
                  <TrendingUp size={16} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">Boost Ranking</p>
                  <p className="text-xs text-gray-500 leading-relaxed mt-1">Verified actions carry more weight in the community leaderboard calculations.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-8 rounded-[2rem] shadow-eco text-white">
            <div className="flex items-center gap-2 mb-4">
              <Zap size={24} className="fill-white" />
              <h3 className="text-xl font-black tracking-tight">Eco Tip</h3>
            </div>
            <p className="text-amber-50 font-medium text-sm leading-relaxed">
              "Did you know? A single mature tree can absorb up to 22kg of CO2 per year. Your planting today builds a forest for tomorrow."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogAction;

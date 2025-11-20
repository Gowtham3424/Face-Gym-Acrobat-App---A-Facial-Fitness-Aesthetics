
import React, { useState, useEffect, useRef } from 'react';
import { 
  Dumbbell, 
  Camera, 
  MessageSquare, 
  Search, 
  Video, 
  Sparkles, 
  Activity, 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronRight, 
  CheckCircle2,
  Loader2,
  Image as ImageIcon,
  Film,
  LayoutDashboard,
  Trophy,
  Flame,
  Apple,
  Footprints,
  Plus,
  Utensils,
  X,
  Upload
} from 'lucide-react';
import { AppTab, Exercise, ChatMessage, AnalysisResult, GeneratedMedia, WorkoutLog, MealLog } from './types';
import { SAMPLE_EXERCISES, GYMNASTICS_THEME, APP_NAME, BADGES } from './constants';
import * as GeminiService from './services/geminiService';

// --- Helper Components ---

const BadgeIcon = ({ iconId, className }: { iconId: string, className?: string }) => {
  switch(iconId) {
    case 'footprints': return <Footprints className={className} />;
    case 'flame': return <Flame className={className} />;
    case 'apple': return <Apple className={className} />;
    case 'trophy': return <Trophy className={className} />;
    default: return <Trophy className={className} />;
  }
};

const Navigation = ({ activeTab, setTab }: { activeTab: AppTab, setTab: (t: AppTab) => void }) => {
  const navItems = [
    { id: AppTab.DASHBOARD, label: 'Home', icon: LayoutDashboard },
    { id: AppTab.WORKOUT, label: 'Routine', icon: Dumbbell },
    { id: AppTab.ANALYSIS, label: 'Scan', icon: Camera },
    { id: AppTab.DIET_SEARCH, label: 'Diet', icon: Search },
    { id: AppTab.STUDIO, label: 'Studio', icon: Video },
    { id: AppTab.COACH, label: 'Coach', icon: MessageSquare },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 z-50 pb-safe">
      <div className="flex justify-around items-center max-w-md mx-auto h-16 px-1">
        {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
                <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-200 ${isActive ? 'text-indigo-400 -translate-y-1' : 'text-slate-500 hover:text-slate-300'}`}
                >
                <div className={`p-1.5 rounded-full ${isActive ? 'bg-indigo-500/20' : ''}`}>
                    <item.icon size={isActive ? 20 : 18} />
                </div>
                <span className="text-[9px] font-medium">{item.label}</span>
                </button>
            )
        })}
      </div>
    </nav>
  );
};

const Header = () => {
    return (
        <header className="fixed top-0 w-full z-40 bg-slate-950/80 backdrop-blur-sm border-b border-slate-800 p-4">
            <div className="flex items-center justify-between max-w-4xl mx-auto">
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <Activity className="text-white w-5 h-5" />
                    </div>
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                        {APP_NAME}
                    </h1>
                </div>
                <div className="text-xs font-mono text-slate-500 border border-slate-800 px-2 py-1 rounded">
                    v2.6
                </div>
            </div>
        </header>
    )
}

// --- Tabs ---

const DashboardTab = ({ workoutLogs, mealLogs }: { workoutLogs: WorkoutLog[], mealLogs: MealLog[] }) => {
  const [motivation, setMotivation] = useState("Let's get glowing!");

  useEffect(() => {
    GeminiService.getProgressMotivation(workoutLogs.length, mealLogs.length).then(setMotivation);
  }, [workoutLogs.length, mealLogs.length]);

  // Simple activity data for last 7 days
  const getLast7DaysData = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dayStr = d.toDateString();
      const count = workoutLogs.filter(l => new Date(l.date).toDateString() === dayStr).length;
      days.push({ day: d.toLocaleDateString('en-US', { weekday: 'narrow' }), count, fullDate: dayStr });
    }
    return days;
  };

  const activityData = getLast7DaysData();
  const maxActivity = Math.max(...activityData.map(d => d.count), 1);

  return (
    <div className="pt-20 pb-24 px-4 max-w-lg mx-auto space-y-6">
      {/* Motivation Card */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 shadow-lg shadow-indigo-500/20 relative overflow-hidden">
        <div className="absolute -right-4 -top-4 bg-white/10 w-24 h-24 rounded-full blur-2xl"></div>
        <h2 className="text-white font-bold text-lg mb-1 flex items-center">
          <Sparkles className="w-5 h-5 mr-2 text-yellow-300" />
          Daily Motivation
        </h2>
        <p className="text-indigo-100 italic text-sm">"{motivation}"</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-3 flex flex-col items-center justify-center">
          <Dumbbell className="text-blue-400 w-6 h-6 mb-2" />
          <span className="text-2xl font-bold text-white">{workoutLogs.length}</span>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider">Workouts</span>
        </div>
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-3 flex flex-col items-center justify-center">
          <Apple className="text-green-400 w-6 h-6 mb-2" />
          <span className="text-2xl font-bold text-white">{mealLogs.length}</span>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider">Meals</span>
        </div>
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-3 flex flex-col items-center justify-center">
          <Flame className="text-orange-400 w-6 h-6 mb-2" />
          <span className="text-2xl font-bold text-white">{activityData.filter(d => d.count > 0).length}</span>
          <span className="text-[10px] text-slate-400 uppercase tracking-wider">Active Days</span>
        </div>
      </div>

      {/* Activity Chart */}
      <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
        <h3 className="text-white font-bold mb-4 text-sm">Weekly Consistency</h3>
        <div className="flex items-end justify-between h-32 space-x-2">
          {activityData.map((day, i) => (
            <div key={i} className="flex flex-col items-center space-y-2 flex-1">
              <div className="w-full bg-slate-700/50 rounded-t-md relative h-24 flex items-end overflow-hidden group">
                 <div 
                  style={{ height: `${(day.count / maxActivity) * 100}%` }} 
                  className={`w-full rounded-t-md transition-all duration-500 ${day.count > 0 ? 'bg-indigo-500 group-hover:bg-indigo-400' : 'bg-slate-700/0'}`}
                 ></div>
              </div>
              <span className="text-[10px] text-slate-400 font-medium">{day.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div>
        <h3 className="text-white font-bold mb-3 text-sm">Achievements</h3>
        <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
          {BADGES.map((badge) => {
            const isUnlocked = 
              (badge.type === 'workout' && workoutLogs.length >= badge.threshold) ||
              (badge.type === 'meal' && mealLogs.length >= badge.threshold);
            
            return (
              <div key={badge.id} className={`flex-shrink-0 w-24 flex flex-col items-center p-3 rounded-xl border transition-all ${isUnlocked ? 'bg-slate-800 border-indigo-500/50 shadow-lg shadow-indigo-500/10' : 'bg-slate-900 border-slate-800 opacity-50'}`}>
                 <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${isUnlocked ? 'bg-indigo-500 text-white' : 'bg-slate-700 text-slate-500'}`}>
                    <BadgeIcon iconId={badge.iconId} className="w-5 h-5" />
                 </div>
                 <span className="text-[10px] font-bold text-center text-slate-200 leading-tight mb-1">{badge.name}</span>
                 <span className="text-[9px] text-center text-slate-500">{badge.requirement}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent History */}
      <div>
         <h3 className="text-white font-bold mb-3 text-sm">Recent Activity</h3>
         <div className="space-y-2">
            {[...workoutLogs, ...mealLogs].sort((a, b) => b.date - a.date).slice(0, 5).map((log) => (
              <div key={log.id} className="bg-slate-800/30 border border-slate-700/50 p-3 rounded-lg flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${'exerciseName' in log ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'}`}>
                    {'exerciseName' in log ? <Dumbbell size={14}/> : <Utensils size={14}/>}
                  </div>
                  <div>
                    <p className="text-sm text-slate-200 font-medium">{'exerciseName' in log ? log.exerciseName : log.description}</p>
                    <p className="text-[10px] text-slate-500">{new Date(log.date).toLocaleDateString()} • {new Date(log.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                  </div>
                </div>
                {'duration' in log && <span className="text-xs text-indigo-300 font-mono">{log.duration}s</span>}
              </div>
            ))}
            {workoutLogs.length === 0 && mealLogs.length === 0 && (
               <div className="text-center text-slate-500 text-xs py-4 italic">No activity yet. Go do some face yoga!</div>
            )}
         </div>
      </div>
    </div>
  );
};

const WorkoutTab = ({ onComplete }: { onComplete: (log: WorkoutLog) => void }) => {
    const [activeExerciseIndex, setActiveExerciseIndex] = useState<number | null>(null);
    const [timer, setTimer] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [quickTip, setQuickTip] = useState<string>("");
    const [completed, setCompleted] = useState(false);
    const timerRef = useRef<number | null>(null);

    const activeExercise = activeExerciseIndex !== null ? SAMPLE_EXERCISES[activeExerciseIndex] : null;

    useEffect(() => {
        GeminiService.getFastFitnessTip().then(setQuickTip).catch(console.error);
    }, []);

    useEffect(() => {
        if (isPlaying && timer > 0) {
            // Fix: Use window.setInterval to return a number ID compatible with browser types
            timerRef.current = window.setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        } else if (timer === 0 && isPlaying) {
            setIsPlaying(false);
            setCompleted(true);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isPlaying, timer]);

    const startExercise = (index: number) => {
        setActiveExerciseIndex(index);
        setTimer(SAMPLE_EXERCISES[index].durationSeconds);
        setIsPlaying(true);
        setCompleted(false);
    };

    const handleFinish = () => {
      if (activeExercise) {
        onComplete({
          id: Date.now().toString(),
          date: Date.now(),
          exerciseName: activeExercise.name,
          duration: activeExercise.durationSeconds
        });
        setActiveExerciseIndex(null);
        setCompleted(false);
      }
    };

    return (
        <div className="pt-20 pb-24 px-4 max-w-lg mx-auto space-y-6">
            {!activeExercise ? (
                <div className="grid gap-4">
                    {quickTip && (
                        <div className="bg-indigo-900/30 border border-indigo-500/30 p-3 rounded-lg flex items-start space-x-3 animate-fade-in">
                            <Sparkles className="text-yellow-400 w-5 h-5 flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="text-xs font-bold text-indigo-300 uppercase mb-1">Lightning Tip</h3>
                                <p className="text-sm text-indigo-100 italic">"{quickTip}"</p>
                            </div>
                        </div>
                    )}
                    <h2 className="text-2xl font-bold text-white mb-2">Today's Circuit</h2>
                    {SAMPLE_EXERCISES.map((ex, idx) => (
                        <div key={ex.id} onClick={() => startExercise(idx)} className="bg-slate-800/50 border border-slate-700 hover:border-indigo-500 p-4 rounded-xl cursor-pointer transition-all group">
                            <div className="flex items-center space-x-4">
                                <div className="w-16 h-16 bg-slate-700 rounded-lg overflow-hidden relative">
                                    <img src={ex.gifUrl} alt={ex.name} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                        <Play className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg text-white">{ex.name}</h3>
                                    <div className="flex items-center space-x-2 text-xs text-slate-400 mt-1">
                                        <span className="px-2 py-0.5 bg-slate-700 rounded text-white">{ex.durationSeconds}s</span>
                                        <span>• {ex.targetArea}</span>
                                        <span>• {ex.difficulty}</span>
                                    </div>
                                </div>
                                <ChevronRight className="text-slate-500" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col h-[70vh] justify-between relative">
                     <div className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 relative flex-1 flex flex-col">
                        <button onClick={() => setActiveExerciseIndex(null)} className="absolute top-4 left-4 z-10 bg-black/50 p-2 rounded-full text-white">
                            Back
                        </button>
                        <div className="h-64 relative flex-shrink-0">
                             <img src={activeExercise.gifUrl} alt={activeExercise.name} className="w-full h-full object-cover" />
                             <div className="absolute bottom-0 w-full bg-gradient-to-t from-slate-900 to-transparent p-4 pt-10">
                                <h2 className="text-2xl font-bold text-white">{activeExercise.name}</h2>
                             </div>
                        </div>
                        <div className="p-6 flex flex-col flex-1 justify-between">
                            <p className="text-slate-300 mb-4 leading-relaxed">{activeExercise.description}</p>
                            
                            <div className="flex items-center justify-center space-x-4 mb-4">
                                <div className="text-6xl font-black tabular-nums tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500">
                                    {timer}
                                </div>
                                <div className="text-xl text-slate-500 font-medium self-end mb-4">sec</div>
                            </div>

                            {!completed ? (
                                <div className="flex items-center justify-center space-x-6">
                                    <button 
                                        onClick={() => {
                                            setTimer(activeExercise.durationSeconds);
                                            setIsPlaying(false);
                                            setCompleted(false);
                                        }}
                                        className="p-4 rounded-full bg-slate-700 text-white hover:bg-slate-600 transition-colors"
                                    >
                                        <RotateCcw size={24} />
                                    </button>
                                    <button 
                                        onClick={() => setIsPlaying(!isPlaying)}
                                        className={`p-6 rounded-full text-white shadow-lg shadow-indigo-500/30 transition-all active:scale-95 ${isPlaying ? 'bg-slate-700' : 'bg-indigo-600 hover:bg-indigo-500'}`}
                                    >
                                        {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
                                    </button>
                                </div>
                            ) : (
                                <div className="animate-fade-in-up">
                                    <button 
                                        onClick={handleFinish}
                                        className="w-full py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-green-500/20"
                                    >
                                        <CheckCircle2 />
                                        <span>Complete Workout</span>
                                    </button>
                                </div>
                            )}
                        </div>
                     </div>
                </div>
            )}
        </div>
    );
}

const AnalysisTab = () => {
    const [image, setImage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const startCamera = async () => {
        setIsCameraOpen(true);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Camera error", err);
            setIsCameraOpen(false);
            alert("Could not access camera");
        }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
        setIsCameraOpen(false);
    };

    const capturePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            if (ctx) {
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/png');
                setImage(dataUrl);
                stopCamera();
                analyzeImage(dataUrl); 
            }
        }
    };

    const analyzeImage = async (base64Url: string) => {
        setLoading(true);
        try {
            const base64Data = base64Url.split(',')[1];
            const mimeType = base64Url.match(/:(.*?);/)?.[1] || 'image/png';
            const analysis = await GeminiService.analyzeFaceImage(base64Data, mimeType);
            setResult(analysis);
        } catch (err) {
            console.error(err);
            alert("Failed to analyze. Please try again.");
            setImage(null);
        } finally {
            setLoading(false);
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64 = reader.result as string;
                setImage(base64);
                analyzeImage(base64);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="pt-20 pb-24 px-4 max-w-lg mx-auto min-h-screen">
            {isCameraOpen && (
                <div className="fixed inset-0 z-[60] bg-black flex flex-col">
                    <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden">
                        <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                        <canvas ref={canvasRef} className="hidden" />
                        <button onClick={stopCamera} className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white z-10">
                            <X size={24} />
                        </button>
                    </div>
                    <div className="h-32 bg-black flex items-center justify-center space-x-8 pb-safe">
                         <button onClick={stopCamera} className="text-white font-medium">Cancel</button>
                         <button 
                            onClick={capturePhoto}
                            className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center p-1"
                         >
                            <div className="w-full h-full bg-white rounded-full active:scale-90 transition-transform" />
                         </button>
                         <div className="w-12" /> {/* Spacer for centering */}
                    </div>
                </div>
            )}

            <h2 className="text-2xl font-bold text-white mb-6">Biometric Scan</h2>
            
            {!result ? (
                <div className="space-y-4">
                    {image ? (
                        <div className="relative rounded-3xl overflow-hidden border-4 border-indigo-500 shadow-xl max-h-96">
                             <img src={image} alt="Preview" className="w-full h-full object-cover" />
                             {loading && (
                                 <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center backdrop-blur-sm">
                                    <Loader2 className="animate-spin w-10 h-10 text-indigo-400 mb-3" />
                                    <p className="text-indigo-200 font-medium animate-pulse">Analyzing Structure...</p>
                                 </div>
                             )}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4">
                             <div 
                                onClick={startCamera}
                                className="bg-slate-800 hover:bg-slate-700 border-2 border-slate-700 rounded-3xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all h-48"
                             >
                                <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mb-3 shadow-lg shadow-indigo-500/30">
                                    <Camera className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-white">Take Selfie</h3>
                                <p className="text-xs text-slate-400 mt-1">Use camera for live analysis</p>
                             </div>

                             <div 
                                onClick={() => fileInputRef.current?.click()}
                                className="bg-slate-800/50 hover:bg-slate-800 border-2 border-dashed border-slate-700 rounded-3xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all"
                             >
                                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                                <Upload className="w-6 h-6 text-slate-400 mb-2" />
                                <span className="text-sm font-medium text-slate-300">Upload from Gallery</span>
                             </div>
                        </div>
                    )}
                </div>
            ) : (
                <div className="space-y-6 animate-fade-in-up">
                     <div className="grid grid-cols-2 gap-4">
                        <div className="bg-indigo-600 rounded-2xl p-5 relative overflow-hidden">
                            <div className="absolute -right-6 -top-6 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
                            <h3 className="text-indigo-100 text-[10px] uppercase font-bold tracking-wider mb-1">Face Shape</h3>
                            <p className="text-2xl font-black text-white">{result.faceShape}</p>
                        </div>
                        <div className="bg-purple-600 rounded-2xl p-5 relative overflow-hidden">
                            <div className="absolute -right-6 -top-6 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
                            <h3 className="text-purple-100 text-[10px] uppercase font-bold tracking-wider mb-1">Est. Face Fat</h3>
                            <p className="text-2xl font-black text-white">{result.faceFatPercentage}</p>
                        </div>
                     </div>

                     <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
                        <h3 className="text-white font-bold mb-4 flex items-center">
                            <CheckCircle2 className="w-5 h-5 text-green-400 mr-2" />
                            Focus Areas
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {result.areasToFocus?.map((area, i) => (
                                <span key={i} className="px-3 py-1 bg-slate-700 rounded-full text-slate-200 text-sm">{area}</span>
                            ))}
                        </div>
                     </div>

                     <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
                        <h3 className="text-white font-bold mb-2">Coach's Tip</h3>
                        <p className="text-slate-300 text-sm leading-relaxed">{result.tips}</p>
                     </div>

                     <button onClick={() => { setResult(null); setImage(null); }} className="w-full py-4 bg-slate-700 rounded-xl text-white font-bold hover:bg-slate-600 transition-colors">
                        New Scan
                     </button>
                </div>
            )}
        </div>
    );
}

const DietSearchTab = ({ onLogMeal }: { onLogMeal: (log: MealLog) => void }) => {
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const [response, setResponse] = useState<{ text: string, sources: { title: string, uri: string }[] } | null>(null);
    const [mealInput, setMealInput] = useState("");
    const [mealType, setMealType] = useState<'breakfast'|'lunch'|'dinner'|'snack'>('snack');

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;
        setLoading(true);
        try {
            const res = await GeminiService.searchDietInfo(query);
            setResponse(res);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleLog = () => {
        if(!mealInput.trim()) return;
        onLogMeal({
            id: Date.now().toString(),
            date: Date.now(),
            description: mealInput,
            type: mealType
        });
        setMealInput("");
        alert("Meal Logged!");
    }

    return (
        <div className="pt-20 pb-24 px-4 max-w-lg mx-auto min-h-screen space-y-8">
            
            {/* Log Meal Section */}
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">
                <h2 className="text-lg font-bold text-white mb-4 flex items-center">
                    <Utensils className="w-5 h-5 mr-2 text-indigo-400"/>
                    Quick Log
                </h2>
                <div className="space-y-3">
                    <input 
                        type="text"
                        value={mealInput}
                        onChange={(e) => setMealInput(e.target.value)}
                        placeholder="What did you eat?"
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm text-white"
                    />
                    <div className="flex gap-2">
                        {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map(t => (
                            <button 
                                key={t}
                                onClick={() => setMealType(t)}
                                className={`px-3 py-1 rounded-md text-xs capitalize border transition-colors ${mealType === t ? 'bg-indigo-600 border-indigo-500 text-white' : 'border-slate-700 text-slate-400'}`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                    <button onClick={handleLog} className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-bold">
                        Log Meal
                    </button>
                </div>
            </div>

            {/* Search Section */}
            <div>
                <h2 className="text-2xl font-bold text-white mb-4">Ask Nutritionist AI</h2>
                <form onSubmit={handleSearch} className="relative mb-6">
                    <input 
                        type="text" 
                        value={query} 
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Foods for collagen..." 
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl py-4 pl-12 pr-12 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    />
                    <Search className="absolute left-4 top-4 text-slate-500" />
                    <button type="submit" disabled={loading} className="absolute right-2 top-2 bg-indigo-600 p-2 rounded-lg text-white disabled:opacity-50">
                        {loading ? <Loader2 className="animate-spin w-5 h-5"/> : <ChevronRight className="w-5 h-5"/>}
                    </button>
                </form>

                {response && (
                    <div className="space-y-6 animate-fade-in">
                        <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6">
                            <div className="prose prose-invert prose-sm max-w-none">
                                {response.text.split('\n').map((line, i) => <p key={i} className="mb-2">{line}</p>)}
                            </div>
                        </div>
                        
                        {response.sources.length > 0 && (
                            <div>
                                <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">Sources</h4>
                                <div className="space-y-2">
                                    {response.sources.map((source, i) => (
                                        <a key={i} href={source.uri} target="_blank" rel="noreferrer" className="block bg-slate-900 p-3 rounded-lg border border-slate-800 hover:border-indigo-500 transition-colors">
                                            <p className="text-sm font-medium text-indigo-400 truncate">{source.title}</p>
                                            <p className="text-xs text-slate-500 truncate">{source.uri}</p>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

const StudioTab = () => {
    const [mode, setMode] = useState<'edit' | 'video'>('video');
    const [prompt, setPrompt] = useState("");
    const [image, setImage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [generatedMedia, setGeneratedMedia] = useState<GeneratedMedia | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => setImage(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleGenerate = async () => {
        if (!prompt) return;
        setLoading(true);
        setGeneratedMedia(null);
        
        try {
            if (mode === 'edit') {
                // Image Editing
                if (!image) { alert("Upload an image first"); setLoading(false); return; }
                const base64Data = image.split(',')[1];
                const resultUrl = await GeminiService.editImageWithPrompt(base64Data, 'image/png', prompt); // Assuming png input
                setGeneratedMedia({ type: 'image', url: resultUrl, prompt });
            } else {
                // Veo Video
                if ((window as any).aistudio) {
                    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
                    if (!hasKey) {
                        await (window as any).aistudio.openSelectKey();
                    }
                }

                let resultUrl;
                if (image) {
                    // Image to Video
                    const base64Data = image.split(',')[1];
                    resultUrl = await GeminiService.generateVeoVideo(prompt, '16:9', base64Data);
                } else {
                    // Text to Video
                    resultUrl = await GeminiService.generateVeoVideo(prompt, '16:9', undefined);
                }
                setGeneratedMedia({ type: 'video', url: resultUrl, prompt });
            }
        } catch (err: any) {
            console.error(err);
             const errorMessage = err.message || JSON.stringify(err);
             if (errorMessage.includes("Requested entity was not found") && (window as any).aistudio) {
                 try {
                    await (window as any).aistudio.openSelectKey();
                    alert("API Key re-selected. Please try generating again.");
                 } catch(e) {
                    alert(`Generation failed: ${errorMessage}`);
                 }
             } else {
                 alert(`Generation failed: ${errorMessage}`);
             }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pt-20 pb-24 px-4 max-w-lg mx-auto min-h-screen">
            <div className="flex space-x-4 mb-6">
                <button onClick={() => setMode('video')} className={`flex-1 py-2 rounded-xl font-bold transition-colors ${mode === 'video' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                    Veo Video
                </button>
                <button onClick={() => setMode('edit')} className={`flex-1 py-2 rounded-xl font-bold transition-colors ${mode === 'edit' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                    Magic Edit
                </button>
            </div>

            <div className="space-y-4">
                <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
                    {image ? (
                        <div className="relative">
                            <img src={image} alt="Source" className="w-full h-48 object-cover rounded-lg" />
                            <button onClick={() => setImage(null)} className="absolute top-2 right-2 bg-black/60 p-1 rounded-full text-white hover:bg-red-500"><RotateCcw size={16}/></button>
                        </div>
                    ) : (
                        <div onClick={() => fileInputRef.current?.click()} className="h-32 border-2 border-dashed border-slate-600 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-slate-700/50">
                            <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
                            <ImageIcon className="text-slate-500 mb-2" />
                            <span className="text-xs text-slate-400">Upload source image (optional for Video)</span>
                        </div>
                    )}
                </div>

                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={mode === 'video' ? "Describe the video you want to create (e.g., 'A cinematic intro of a face yoga routine')..." : "Describe the edit (e.g., 'Add a soft glow and gym background')..."}
                    className="w-full h-32 bg-slate-800 border border-slate-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"
                />

                <button 
                    onClick={handleGenerate} 
                    disabled={loading || !prompt}
                    className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl font-bold text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all disabled:opacity-50 flex items-center justify-center"
                >
                    {loading ? <Loader2 className="animate-spin mr-2"/> : <Sparkles className="mr-2" />}
                    {mode === 'video' ? 'Generate Video' : 'Generate Edit'}
                </button>
            </div>

            {generatedMedia && (
                <div className="mt-8 animate-fade-in-up">
                    <h3 className="text-white font-bold mb-4">Result</h3>
                    <div className="rounded-xl overflow-hidden border border-slate-600 shadow-2xl">
                        {generatedMedia.type === 'video' ? (
                            <video src={generatedMedia.url} controls className="w-full aspect-video bg-black" />
                        ) : (
                            <img src={generatedMedia.url} alt="Generated" className="w-full" />
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

const CoachTab = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { id: '1', role: 'model', text: "Hi! I'm your FaceGym Coach. Ask me anything about facial exercises, diet, or routine planning!", timestamp: Date.now() }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;
        const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input, timestamp: Date.now() };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        try {
            // Format history for API
            const history = messages.map(m => ({ role: m.role, parts: [{ text: m.text }] }));
            const responseText = await GeminiService.sendChatMessage(history, userMsg.text);
            const aiMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'model', text: responseText, timestamp: Date.now() };
            setMessages(prev => [...prev, aiMsg]);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pt-20 pb-24 px-4 max-w-lg mx-auto h-screen flex flex-col">
             <div className="flex-1 overflow-y-auto space-y-4 pb-4">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'}`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                         <div className="bg-slate-800 p-4 rounded-2xl rounded-bl-none border border-slate-700 flex space-x-2">
                            <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms'}}></div>
                            <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms'}}></div>
                            <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms'}}></div>
                         </div>
                    </div>
                )}
                <div ref={bottomRef}></div>
             </div>
             <div className="mt-2">
                 <div className="relative">
                     <input 
                        type="text" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask coach..."
                        className="w-full bg-slate-800 border border-slate-700 rounded-full py-4 pl-6 pr-14 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                     />
                     <button onClick={handleSend} disabled={loading || !input} className="absolute right-2 top-2 bg-indigo-600 p-2 rounded-full text-white hover:bg-indigo-500 disabled:opacity-50">
                         <MessageSquare size={20} />
                     </button>
                 </div>
             </div>
        </div>
    );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>([]);
  const [mealLogs, setMealLogs] = useState<MealLog[]>([]);

  const addWorkoutLog = (log: WorkoutLog) => {
    setWorkoutLogs(prev => [...prev, log]);
  };

  const addMealLog = (log: MealLog) => {
    setMealLogs(prev => [...prev, log]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-indigo-500 selection:text-white overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div className="absolute top-0 left-0 w-full h-96 bg-indigo-900/20 blur-[100px] rounded-full mix-blend-screen opacity-30 animate-float"></div>
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-900/20 blur-[100px] rounded-full mix-blend-screen opacity-30"></div>
      </div>

      <Header />

      <main className="relative z-10">
        {activeTab === AppTab.DASHBOARD && <DashboardTab workoutLogs={workoutLogs} mealLogs={mealLogs} />}
        {activeTab === AppTab.WORKOUT && <WorkoutTab onComplete={addWorkoutLog} />}
        {activeTab === AppTab.ANALYSIS && <AnalysisTab />}
        {activeTab === AppTab.DIET_SEARCH && <DietSearchTab onLogMeal={addMealLog} />}
        {activeTab === AppTab.STUDIO && <StudioTab />}
        {activeTab === AppTab.COACH && <CoachTab />}
      </main>

      <Navigation activeTab={activeTab} setTab={setActiveTab} />
    </div>
  );
}

import { X, Wind, Eye, Music, Timer, Play, Pause, RotateCcw } from 'lucide-react';
import { useState, useEffect } from 'react';

interface RecoveryModalProps {
  type: 'breathing' | 'eye_rest' | 'focus_music' | 'pomodoro';
  onClose: () => void;
}

export default function RecoveryModal({ type, onClose }: RecoveryModalProps) {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');

  const configs = {
    breathing: {
      icon: Wind,
      title: 'Breathing Exercise',
      gradient: 'from-cyan-300 to-blue-400',
      duration: 120, // 2 minutes
      description: 'Follow the breathing pattern to reduce stress and restore calm',
    },
    eye_rest: {
      icon: Eye,
      title: 'Eye Rest Exercise',
      gradient: 'from-emerald-300 to-teal-400',
      duration: 120, // 2 minutes
      description: '20-20-20 rule: Look at something 20 feet away for 20 seconds',
    },
    focus_music: {
      icon: Music,
      title: 'Focus Music',
      gradient: 'from-violet-300 to-purple-400',
      duration: 1500, // 25 minutes
      description: 'Ambient sounds to help you concentrate',
    },
    pomodoro: {
      icon: Timer,
      title: 'Pomodoro Timer',
      gradient: 'from-rose-300 to-pink-400',
      duration: 1500, // 25 minutes
      description: '25 minutes of focused work followed by a 5-minute break',
    },
  };

  const config = configs[type];
  const Icon = config.icon;

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
    }
  }, [isActive, timeLeft]);

  // Breathing animation cycle
  useEffect(() => {
    if (type === 'breathing' && isActive) {
      const cycle = setTimeout(() => {
        if (breathPhase === 'inhale') setBreathPhase('hold');
        else if (breathPhase === 'hold') setBreathPhase('exhale');
        else setBreathPhase('inhale');
      }, breathPhase === 'hold' ? 4000 : 4000);
      return () => clearTimeout(cycle);
    }
  }, [breathPhase, isActive, type]);

  const handleStart = () => {
    setTimeLeft(config.duration);
    setIsActive(true);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeLeft(config.duration);
    setBreathPhase('inhale');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = timeLeft > 0 ? ((config.duration - timeLeft) / config.duration) * 100 : 0;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-[32px] max-w-md w-full shadow-[0_20px_60px_rgba(147,112,219,0.3)] overflow-hidden">
        {/* Header */}
        <div className={`bg-gradient-to-r ${config.gradient} p-6 text-white`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm p-2 rounded-xl">
                <Icon className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h2 className="text-2xl font-semibold">{config.title}</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
          <p className="text-white/90 text-sm">{config.description}</p>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Breathing Animation */}
          {type === 'breathing' && (
            <div className="mb-8">
              <div className="flex flex-col items-center">
                <div 
                  className={`w-40 h-40 rounded-full bg-gradient-to-br ${config.gradient} opacity-30 transition-all duration-4000 ease-in-out mb-4`}
                  style={{
                    transform: breathPhase === 'inhale' ? 'scale(1.3)' : 
                              breathPhase === 'exhale' ? 'scale(0.7)' : 'scale(1)',
                  }}
                />
                <p className="text-2xl font-semibold text-gray-800 capitalize">
                  {breathPhase}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {breathPhase === 'inhale' && 'Breathe in slowly through your nose'}
                  {breathPhase === 'hold' && 'Hold your breath'}
                  {breathPhase === 'exhale' && 'Breathe out slowly through your mouth'}
                </p>
              </div>
            </div>
          )}

          {/* Eye Rest Instructions */}
          {type === 'eye_rest' && (
            <div className="mb-8 space-y-4">
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-4">
                <h3 className="font-semibold text-gray-800 mb-2">The 20-20-20 Rule</h3>
                <ol className="space-y-2 text-sm text-gray-600">
                  <li className="flex gap-2">
                    <span className="font-semibold">1.</span>
                    <span>Every 20 minutes, take a break</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-semibold">2.</span>
                    <span>Look at something 20 feet away</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-semibold">3.</span>
                    <span>Focus on it for 20 seconds</span>
                  </li>
                </ol>
              </div>
            </div>
          )}

          {/* Timer Display */}
          <div className="text-center mb-6">
            <div className="text-6xl font-bold bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent mb-2">
              {formatTime(timeLeft || config.duration)}
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full bg-gradient-to-r ${config.gradient} transition-all duration-300`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="flex gap-3 justify-center">
            {!isActive && timeLeft === 0 && (
              <button
                onClick={handleStart}
                className={`bg-gradient-to-r ${config.gradient} text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2`}
              >
                <Play className="w-5 h-5" strokeWidth={1.5} />
                Start
              </button>
            )}
            
            {isActive && (
              <button
                onClick={handlePause}
                className="bg-gradient-to-r from-gray-300 to-gray-400 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
              >
                <Pause className="w-5 h-5" strokeWidth={1.5} />
                Pause
              </button>
            )}
            
            {!isActive && timeLeft > 0 && (
              <button
                onClick={handleStart}
                className={`bg-gradient-to-r ${config.gradient} text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2`}
              >
                <Play className="w-5 h-5" strokeWidth={1.5} />
                Resume
              </button>
            )}
            
            {timeLeft > 0 && timeLeft < config.duration && (
              <button
                onClick={handleReset}
                className="bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
              >
                <RotateCcw className="w-5 h-5" strokeWidth={1.5} />
                Reset
              </button>
            )}
          </div>

          {timeLeft === 0 && !isActive && progress > 0 && (
            <div className="mt-6 text-center">
              <div className={`inline-block bg-gradient-to-r ${config.gradient} text-white px-6 py-2 rounded-full text-sm font-medium`}>
                ✨ Session Complete! Great work!
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

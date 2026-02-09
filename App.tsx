
import React, { useState } from 'react';
import Header from './components/Header';
import WorkoutForm from './components/WorkoutForm';
import WorkoutPlanView from './components/WorkoutPlanView';
import { generateWorkoutPlan } from './services/geminiService';
import { WorkoutInput, WorkoutPlan } from './types';

const App: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateWorkout = async (input: WorkoutInput) => {
    setLoading(true);
    setError(null);
    try {
      const plan = await generateWorkoutPlan(input);
      setWorkoutPlan(plan);
      // Scroll to top of plan on mobile
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      console.error(err);
      setError("Failed to create your workout plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setWorkoutPlan(null);
    setError(null);
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-indigo-500/30">
      {/* Background blobs for aesthetics */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[30%] h-[30%] bg-purple-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-2xl mx-auto px-4">
        <Header />

        {!workoutPlan ? (
          <div className="space-y-6">
            <WorkoutForm onSubmit={handleGenerateWorkout} isLoading={loading} />
            
            {error && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl flex items-start space-x-3">
                <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {!loading && (
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="p-4 bg-slate-800/30 border border-slate-700/50 rounded-xl">
                  <h4 className="text-indigo-400 font-bold text-sm mb-1">Beginner Friendly</h4>
                  <p className="text-xs text-slate-500 italic">Starting slow ensures consistency and safe progress.</p>
                </div>
                <div className="p-4 bg-slate-800/30 border border-slate-700/50 rounded-xl">
                  <h4 className="text-purple-400 font-bold text-sm mb-1">Time Optimized</h4>
                  <p className="text-xs text-slate-500 italic">Maximize results even with just 15 minutes a day.</p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-2">
              <button 
                onClick={handleReset}
                className="text-slate-400 hover:text-white transition-colors flex items-center text-sm font-medium group"
              >
                <svg className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Settings
              </button>
            </div>
            <WorkoutPlanView plan={workoutPlan} />
          </div>
        )}
      </div>

      {/* Persistent Bottom Bar for Mobile convenience if needed */}
      <footer className="fixed bottom-0 w-full bg-slate-900/80 backdrop-blur-md border-t border-slate-800 py-3 text-center sm:hidden">
        <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em]">Powered by Gemini-3 Flash</p>
      </footer>
    </div>
  );
};

export default App;

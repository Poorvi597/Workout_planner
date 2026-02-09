
import React, { useState } from 'react';
import { FitnessGoal, FitnessLevel, WorkoutInput } from '../types';

interface WorkoutFormProps {
  onSubmit: (input: WorkoutInput) => void;
  isLoading: boolean;
}

const WorkoutForm: React.FC<WorkoutFormProps> = ({ onSubmit, isLoading }) => {
  const [goal, setGoal] = useState<FitnessGoal>(FitnessGoal.GeneralFitness);
  const [timeAvailable, setTimeAvailable] = useState<number>(30);
  const [level, setLevel] = useState<FitnessLevel>(FitnessLevel.Beginner);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ goal, timeAvailable, level });
  };

  const goals = Object.values(FitnessGoal);
  const levels = Object.values(FitnessLevel);

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700 shadow-xl space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-3">What is your primary goal?</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {goals.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGoal(g)}
              className={`px-4 py-2 text-sm rounded-lg border transition-all ${
                goal === g
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600 hover:text-slate-200'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-3">How much time do you have? ({timeAvailable} mins)</label>
        <input
          type="range"
          min="10"
          max="120"
          step="5"
          value={timeAvailable}
          onChange={(e) => setTimeAvailable(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-2">
          <span>10m</span>
          <span>60m</span>
          <span>120m</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-3">Your fitness level?</label>
        <div className="flex gap-2">
          {levels.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLevel(l)}
              className={`flex-1 px-4 py-2 text-sm rounded-lg border transition-all ${
                level === l
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600 hover:text-slate-200'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-4 rounded-xl font-bold text-white transition-all transform active:scale-[0.98] ${
          isLoading
            ? 'bg-slate-700 cursor-not-allowed'
            : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-xl shadow-indigo-500/20'
        }`}
      >
        {isLoading ? (
          <div className="flex items-center justify-center space-x-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Generating Routine...</span>
          </div>
        ) : (
          'Create Workout Plan'
        )}
      </button>
    </form>
  );
};

export default WorkoutForm;

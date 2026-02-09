
import React from 'react';
import { WorkoutPlan } from '../types';

interface WorkoutPlanViewProps {
  plan: WorkoutPlan;
}

const WorkoutPlanView: React.FC<WorkoutPlanViewProps> = ({ plan }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-slate-800/80 backdrop-blur p-6 rounded-2xl border border-indigo-500/30 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4">
          <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 text-xs font-bold rounded-full uppercase tracking-wider border border-indigo-500/20">
            {plan.intensity}
          </span>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">{plan.workoutName}</h2>
        <div className="flex items-center space-x-4 text-slate-400 text-sm mb-4">
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-1 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {plan.totalDuration}
          </div>
        </div>
        <p className="text-slate-300 leading-relaxed italic">{plan.overview}</p>
      </div>

      <div className="space-y-6">
        {plan.sections.map((section, sIdx) => (
          <div key={sIdx} className="relative pl-8 border-l-2 border-slate-700 pb-2">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-900 shadow-glow shadow-indigo-500"></div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-indigo-400 uppercase tracking-wide">{section.title}</h3>
              <span className="text-xs text-slate-500 font-medium">{section.duration}</span>
            </div>
            
            <div className="grid gap-4">
              {section.exercises.map((ex, eIdx) => (
                <div key={eIdx} className="bg-slate-800/40 border border-slate-700 rounded-xl p-5 hover:border-slate-600 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <h4 className="font-bold text-slate-100 text-lg">{ex.name}</h4>
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="bg-indigo-600/20 text-indigo-400 px-3 py-1 rounded-md font-semibold border border-indigo-500/20">
                        {ex.sets} {typeof ex.sets === 'number' ? 'Sets' : ''}
                      </span>
                      <span className="bg-emerald-600/20 text-emerald-400 px-3 py-1 rounded-md font-semibold border border-emerald-500/20">
                        {ex.repsOrTime}
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm mb-3 leading-relaxed">{ex.description}</p>
                  <div className="flex items-center text-xs text-amber-400 bg-amber-400/10 w-fit px-2 py-1 rounded">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                    Rest: {ex.rest}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-8 text-center border-t border-slate-800 mt-12">
        <button 
          onClick={() => window.print()}
          className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors flex items-center justify-center mx-auto"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Print Routine
        </button>
      </div>
    </div>
  );
};

export default WorkoutPlanView;

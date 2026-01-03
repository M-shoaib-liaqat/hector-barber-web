
import React, { useState } from 'react';
import { getGroomingAdvice } from '../services/geminiService';

const AIGroomingAdvisor: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    const advice = await getGroomingAdvice(prompt);
    setResponse(advice || '');
    setLoading(false);
  };

  return (
    <section id="ai-advisor" className="py-20 bg-stone-900">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-stone-800 rounded-3xl p-8 border border-stone-700 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500 opacity-5 blur-3xl rounded-full -mr-16 -mt-16"></div>
          
          <div className="text-center mb-8">
            <span className="text-yellow-500 font-semibold tracking-widest uppercase text-sm">AI Assistant</span>
            <h2 className="text-4xl font-bold mt-2">Grooming Advisor</h2>
            <p className="text-stone-400 mt-4 max-w-2xl mx-auto italic">
              "Not sure what style fits your hair type? Ask our AI assistant for a recommendation based on Hector's expertise."
            </p>
          </div>

          <form onSubmit={handleSubmit} className="relative z-10">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., I have thick Asian hair, what fade looks best?"
                className="flex-1 bg-stone-950 border border-stone-600 rounded-xl px-6 py-4 text-stone-100 focus:outline-none focus:border-yellow-500 transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-stone-700 text-stone-950 font-bold px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-yellow-500/20 active:scale-95"
              >
                {loading ? 'Thinking...' : 'Get Advice'}
              </button>
            </div>
          </form>

          {response && (
            <div className="mt-8 p-6 bg-stone-950/50 rounded-2xl border border-stone-700/50 animate-fade-in">
              <p className="text-stone-300 leading-relaxed italic">
                {response}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-xs text-stone-950 font-bold">H</div>
                <span className="text-stone-500 text-sm">Hector's AI Guide</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIGroomingAdvisor;

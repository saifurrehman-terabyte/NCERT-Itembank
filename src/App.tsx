/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  BookOpen, 
  GraduationCap, 
  BrainCircuit, 
  ChevronRight, 
  ChevronLeft,
  RotateCcw,
  Download,
  Copy,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Calculator,
  FlaskConical,
  Languages
} from 'lucide-react';
import { Subject, Grade, CognitiveLevel, Difficulty, QuestionRequest, Question } from './types';
import { generateNCERTQuestions } from './services/geminiService';

export default function App() {
  const [step, setStep] = useState<'landing' | 'form' | 'loading' | 'results'>('landing');
  const [formData, setFormData] = useState<QuestionRequest>({
    subject: 'Math',
    grade: 1,
    learningOutcomes: '',
    cognitiveLevel: 'Knowing',
    difficulty: 'Medium',
    count: 5
  });
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const startGeneration = async () => {
    setStep('loading');
    setError(null);
    try {
      const generated = await generateNCERTQuestions(formData);
      setQuestions(generated);
      setStep('results');
    } catch (err: any) {
      setError(err.message || 'Failed to generate questions. Please try again.');
      setStep('form');
    }
  };

  const handleCopy = () => {
    const text = questions.map((q, i) => {
      let qText = `${i + 1}. ${q.question}\n`;
      if (q.options && q.options.length > 0) {
        qText += q.options.map((opt, j) => `   ${String.fromCharCode(97 + j)}) ${opt}`).join('\n') + '\n';
      }
      qText += `Correct Answer: ${q.correctAnswer}\n`;
      qText += `Explanation: ${q.explanation}\n\n`;
      return qText;
    }).join('\n');
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setStep('landing');
    setQuestions([]);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-[#2D2A26] font-sans selection:bg-[#EEDCB5]">
      {/* Background patterns */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0">
        <svg width="100%" height="100%">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <header className="relative z-10 border-b border-[#E5E1D8] px-6 py-4 flex items-center justify-between bg-white/80 backdrop-blur-md">
        <div className="flex items-center gap-2" onClick={reset} style={{ cursor: 'pointer' }}>
          <div className="w-10 h-10 rounded-xl bg-[#6B4E3D] flex items-center justify-center text-white shadow-lg shadow-[#6B4E3D]/20">
            <GraduationCap size={24} />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">NCERT Question Master</h1>
            <p className="text-[10px] uppercase tracking-widest text-[#8B7D6B] font-semibold">Grades 1-5 AI Assistant</p>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {step === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-8"
            >
              <div className="space-y-4">
                <span className="inline-block px-4 py-1.5 rounded-full bg-[#EEDCB5] text-[#6B4E3D] text-xs font-bold uppercase tracking-wider">
                  Smarter Education
                </span>
                <h2 className="text-5xl font-bold tracking-tight text-[#1A1816]">
                  Create Perfect Questions <br />
                  <span className="text-[#8B7D6B]">In Seconds.</span>
                </h2>
                <p className="max-w-xl mx-auto text-[#6B665F] text-lg">
                  Tailor-made assessment tools for Math, Science, and English.
                  Aligned with NCERT curriculum and Bloom's Taxonomy.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto py-8">
                {[
                  { icon: <BookOpen className="text-orange-500" />, title: "NCERT Based", desc: "Aligned with national standards" },
                  { icon: <BrainCircuit className="text-blue-500" />, title: "Cognitive Levels", desc: "Target specific mental skills" },
                  { icon: <Sparkles className="text-yellow-500" />, title: "AI Powered", desc: "High quality unique prompts" }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-white rounded-2xl border border-[#E5E1D8] text-left space-y-2 hover:shadow-xl transition-shadow duration-300">
                    {item.icon}
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="text-sm text-[#8B7D6B] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setStep('form')}
                className="px-10 py-4 bg-[#6B4E3D] text-white rounded-2xl font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#6B4E3D]/20 flex items-center gap-2 mx-auto"
              >
                Get Started <ChevronRight size={20} />
              </button>
            </motion.div>
          )}

          {step === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-3xl border border-[#E5E1D8] shadow-sm overflow-hidden"
            >
              <div className="p-8 space-y-8">
                <div className="flex items-center gap-4 border-b border-[#F0EEEA] pb-6">
                  <div className="w-12 h-12 rounded-full bg-[#F5F4F0] flex items-center justify-center text-[#6B4E3D]">
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Configure Questions</h2>
                    <p className="text-sm text-[#8B7D6B]">Fill in the details for your custom assessment</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Subject */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#8B7D6B]">Subject</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Math', 'Science', 'English'].map((s) => (
                        <button
                          key={s}
                          onClick={() => setFormData({ ...formData, subject: s as Subject })}
                          className={`py-3 rounded-xl border-2 transition-all flex flex-col items-center gap-1 ${
                            formData.subject === s 
                              ? 'border-[#6B4E3D] bg-[#F5F4F0] text-[#6B4E3D] font-bold' 
                              : 'border-[#F0EEEA] text-[#8B7D6B] hover:border-[#E5E1D8]'
                          }`}
                        >
                          {s === 'Math' && <Calculator size={18} />}
                          {s === 'Science' && <FlaskConical size={18} />}
                          {s === 'English' && <Languages size={18} />}
                          <span className="text-xs">{s}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Grade */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#8B7D6B]">Grade Level</label>
                    <div className="flex justify-between gap-1">
                      {[1, 2, 3, 4, 5].map((g) => (
                        <button
                          key={g}
                          onClick={() => setFormData({ ...formData, grade: g as Grade })}
                          className={`w-full py-3 rounded-xl border-2 transition-all ${
                            formData.grade === g 
                              ? 'border-[#6B4E3D] bg-[#F5F4F0] text-[#6B4E3D] font-bold' 
                              : 'border-[#F0EEEA] text-[#8B7D6B] hover:border-[#E5E1D8]'
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cognative Level */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#8B7D6B]">Cognitive Domain (TIMSS)</label>
                    <select
                      value={formData.cognitiveLevel}
                      onChange={(e) => setFormData({ ...formData, cognitiveLevel: e.target.value as CognitiveLevel })}
                      className="w-full p-4 rounded-xl border-2 border-[#F0EEEA] focus:border-[#6B4E3D] outline-none transition-all appearance-none bg-[#FDFCF9]"
                    >
                      {['Knowing', 'Applying', 'Reasoning'].map(level => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </select>
                  </div>

                  {/* Difficulty */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#8B7D6B]">Difficulty</label>
                    <div className="flex gap-2">
                      {['Easy', 'Medium', 'Hard'].map((d) => (
                        <button
                          key={d}
                          onClick={() => setFormData({ ...formData, difficulty: d as Difficulty })}
                          className={`w-full py-3 rounded-xl border-2 transition-all ${
                            formData.difficulty === d 
                              ? 'border-[#6B4E3D] bg-[#F5F4F0] text-[#6B4E3D] font-bold' 
                              : 'border-[#F0EEEA] text-[#8B7D6B] hover:border-[#E5E1D8]'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Learning Outcomes */}
                  <div className="md:col-span-2 space-y-3">
                    <label className="text-xs font-bold uppercase tracking-widest text-[#8B7D6B]">Learning Outcomes / Topic</label>
                    <textarea
                      placeholder="e.g. Addition and Subtraction within 20, Lifecycle of Butterfly, Nouns and Pronouns..."
                      value={formData.learningOutcomes}
                      onChange={(e) => setFormData({ ...formData, learningOutcomes: e.target.value })}
                      className="w-full p-4 h-24 rounded-xl border-2 border-[#F0EEEA] focus:border-[#6B4E3D] outline-none transition-all resize-none bg-[#FDFCF9]"
                    />
                  </div>

                  {/* Count */}
                  <div className="md:col-span-2 space-y-3">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold uppercase tracking-widest text-[#8B7D6B]">Number of Questions</label>
                      <span className="text-sm font-bold text-[#6B4E3D] bg-[#EEDCB5] px-3 py-1 rounded-full">{formData.count}</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="15"
                      value={formData.count}
                      onChange={(e) => setFormData({ ...formData, count: parseInt(e.target.value) })}
                      className="w-full h-2 bg-[#F0EEEA] rounded-lg appearance-none cursor-pointer accent-[#6B4E3D]"
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm">
                    <AlertCircle size={18} /> {error}
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setStep('landing')}
                    className="flex-1 py-4 px-6 border-2 border-[#F0EEEA] text-[#8B7D6B] font-bold rounded-2xl hover:bg-[#F5F4F0] transition-colors flex items-center justify-center gap-2"
                  >
                    <ChevronLeft size={20} /> Back
                  </button>
                  <button
                    onClick={startGeneration}
                    className="flex-[2] py-4 px-6 bg-[#6B4E3D] text-white font-bold rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-[#6B4E3D]/20 flex items-center justify-center gap-2"
                  >
                    Generate Questions <Sparkles size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="text-center space-y-8 py-12"
            >
              <div className="relative inline-block">
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-24 h-24 border-4 border-[#EEDCB5] border-t-[#6B4E3D] rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center text-[#6B4E3D]">
                  <Loader2 className="animate-pulse" size={40} />
                </div>
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight">Designing Assessment...</h2>
                <p className="text-[#8B7D6B]">Our AI is crafting {formData.count} pedagogically sound questions for your {formData.grade}th {formData.subject} class.</p>
              </div>
            </motion.div>
          )}

          {step === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-20 z-20 bg-[#FDFCF9]/80 backdrop-blur-sm py-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setStep('form')}
                    className="p-2 border border-[#E5E1D8] rounded-xl text-[#8B7D6B] hover:bg-white transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <div>
                    <h2 className="flex items-center gap-2 font-bold text-xl">
                      Generated Assessment
                    </h2>
                    <p className="text-xs text-[#8B7D6B] uppercase tracking-wider font-bold">
                      Grade {formData.grade} • {formData.subject} • {formData.difficulty}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleCopy}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
                      copied ? 'bg-green-600 text-white' : 'bg-white border-2 border-[#F0EEEA] text-[#6B4E3D]'
                    }`}
                  >
                    {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                    {copied ? 'Copied!' : 'Copy to Clipboard'}
                  </button>
                  <button
                    onClick={() => {
                       window.print();
                    }}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6B4E3D] text-white font-bold text-sm hover:scale-105 active:scale-95 transition-all"
                  >
                    <Download size={16} /> Print / Save PDF
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                {questions.map((q, index) => (
                  <motion.div
                    key={q.id || index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl border border-[#E5E1D8] p-8 shadow-sm print:shadow-none print:border-b-2 print:border-gray-200"
                  >
                    <div className="flex items-start gap-4">
                      <span className="w-8 h-8 rounded-full bg-[#F5F4F0] flex items-center justify-center text-[#6B4E3D] font-bold text-sm shrink-0">
                        {index + 1}
                      </span>
                      <div className="space-y-6 flex-1">
                        <h3 className="text-lg font-semibold leading-relaxed">
                          {q.question}
                        </h3>

                        {q.options && q.options.length > 0 && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {q.options.map((option, optIndex) => (
                              <div 
                                key={optIndex}
                                className={`p-4 rounded-xl border-2 text-sm flex items-center gap-3 ${
                                  option === q.correctAnswer 
                                    ? 'border-green-100 bg-green-50/50 text-green-800' 
                                    : 'border-[#F0EEEA] bg-white text-[#6B665F]'
                                }`}
                              >
                                <span className="w-6 h-6 rounded-lg bg-[#F5F4F0] flex items-center justify-center font-bold text-[10px] text-[#8B7D6B] uppercase">
                                  {String.fromCharCode(65 + optIndex)}
                                </span>
                                {option}
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="p-4 bg-[#FDFCF9] rounded-xl border border-[#F0EEEA] space-y-2">
                          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-[#6B4E3D]">
                            <CheckCircle2 size={12} /> Correct Answer
                          </div>
                          <p className="text-sm font-semibold">{q.correctAnswer}</p>
                          <div className="pt-2 border-t border-[#F0EEEA]">
                            <p className="text-xs text-[#8B7D6B] leading-relaxed italic">
                              <span className="font-bold text-[#6B4E3D] not-italic mr-1">Explanation:</span>
                              {q.explanation}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="pt-12 text-center pb-20">
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#8B7D6B] hover:text-[#6B4E3D] transition-colors"
                >
                  <RotateCcw size={16} /> Create Another Assessment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="relative z-10 border-t border-[#E5E1D8] py-8 text-center bg-white print:hidden">
        <p className="text-xs text-[#8B7D6B] font-medium tracking-wide">
          Designed for NCERT Curriculum • Powered by Google Gemini AI
        </p>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          header, footer, button, .sticky, input[type="range"] {
            display: none !important;
          }
          body {
            background: white !important;
          }
          main {
            max-width: 100% !important;
            padding: 0 !important;
          }
          .bg-white {
            border: none !important;
            padding: 20px 0 !important;
          }
        }
      `}} />
    </div>
  );
}

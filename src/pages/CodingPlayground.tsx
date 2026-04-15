import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw, Terminal, Code2, CheckCircle2, AlertCircle } from 'lucide-react';

const SAMPLE_PROBLEMS = [
  {
    id: 'lr-1',
    title: 'Linear Regression Prediction',
    description: 'Predict the value of y for x=10 using the formula y = 2x + 5.',
    starter_code: 'def predict(x):\n    # y = 2x + 5\n    y = 2 * x + 5\n    return y\n\nprint(predict(10))',
    expected_output: '25'
  },
  {
    id: 'mean-1',
    title: 'Calculate Mean',
    description: 'Write a function to calculate the average of a list of numbers.',
    starter_code: 'def calculate_mean(numbers):\n    return sum(numbers) / len(numbers)\n\nprint(calculate_mean([10, 20, 30, 40, 50]))',
    expected_output: '30.0'
  }
];

export default function CodingPlayground() {
  const [activeProblem, setActiveProblem] = useState(SAMPLE_PROBLEMS[0]);
  const [code, setCode] = useState(activeProblem.starter_code);
  const [output, setOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const runCode = () => {
    setIsRunning(true);
    setStatus('idle');
    setOutput(['Running Python code...']);

    // Mocking Python execution for the prototype
    setTimeout(() => {
      const lines = code.split('\n');
      const printLine = lines.find(l => l.startsWith('print('));
      
      if (printLine) {
        // Simple logic to "execute" the mock
        if (activeProblem.id === 'lr-1' && code.includes('2 * x + 5')) {
          setOutput(['> 25']);
          setStatus('success');
        } else if (activeProblem.id === 'mean-1' && code.includes('sum(numbers) / len(numbers)')) {
          setOutput(['> 30.0']);
          setStatus('success');
        } else {
          setOutput(['> Error: Unexpected output or logic.']);
          setStatus('error');
        }
      } else {
        setOutput(['> No output produced.']);
      }
      setIsRunning(false);
    }, 1000);
  };

  const resetCode = () => {
    setCode(activeProblem.starter_code);
    setOutput([]);
    setStatus('idle');
  };

  return (
    <div className="max-w-6xl mx-auto py-12">
      <div className="flex items-center gap-4 mb-12">
        <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center">
          <Code2 className="w-6 h-6 text-accent" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Coding Playground</h1>
          <p className="text-text-muted">Interactive Python environment for AI/ML</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar: Problems */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-text-muted mb-4">Sample Tasks</h2>
          {SAMPLE_PROBLEMS.map((prob) => (
            <button
              key={prob.id}
              onClick={() => {
                setActiveProblem(prob);
                setCode(prob.starter_code);
                setOutput([]);
                setStatus('idle');
              }}
              className={`w-full p-4 rounded-xl border text-left transition-all ${
                activeProblem.id === prob.id 
                  ? 'bg-accent/10 border-accent text-white' 
                  : 'bg-card border-border text-text-muted hover:border-accent/30'
              }`}
            >
              <div className="font-bold text-sm mb-1">{prob.title}</div>
              <div className="text-[10px] line-clamp-1">{prob.description}</div>
            </button>
          ))}
        </div>

        {/* Main: Editor & Console */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl bg-[#0f0f0f] border border-border overflow-hidden">
            <div className="px-6 py-4 bg-white/5 border-bottom border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
                <span className="ml-4 text-[10px] font-mono text-text-muted uppercase tracking-widest">main.py</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={resetCode}
                  className="p-2 rounded-lg hover:bg-white/5 text-text-muted transition-colors"
                  title="Reset Code"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={runCode}
                  disabled={isRunning}
                  className="flex items-center gap-2 px-4 py-1.5 bg-accent text-white rounded-lg text-xs font-bold hover:bg-accent/90 transition-all disabled:opacity-50"
                >
                  <Play className="w-3 h-3 fill-current" />
                  {isRunning ? 'Running...' : 'Run Code'}
                </button>
              </div>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-80 p-8 bg-transparent text-[#f3f4f6] font-mono text-sm outline-none resize-none"
              spellCheck={false}
            />
          </div>

          {/* Console */}
          <div className="rounded-2xl bg-card border border-border overflow-hidden">
            <div className="px-6 py-3 bg-white/5 border-bottom border-border flex items-center justify-between">
              <div className="flex items-center gap-2 text-text-muted">
                <Terminal className="w-3 h-3" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Console Output</span>
              </div>
              {status === 'success' && (
                <div className="flex items-center gap-1 text-success text-[10px] font-bold uppercase tracking-widest">
                  <CheckCircle2 className="w-3 h-3" /> Success
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-1 text-red-500 text-[10px] font-bold uppercase tracking-widest">
                  <AlertCircle className="w-3 h-3" /> Error
                </div>
              )}
            </div>
            <div className="p-6 font-mono text-xs min-h-[120px]">
              {output.length === 0 ? (
                <span className="text-text-muted/30 italic">No output yet. Click 'Run Code' to execute.</span>
              ) : (
                output.map((line, i) => (
                  <div key={i} className={line.startsWith('>') ? 'text-accent' : 'text-text-muted'}>
                    {line}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

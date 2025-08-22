import { useEffect, useState } from 'react';

interface Question {
  problem: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  pattern: string;
  concepts: string;
  patternGroup: string;
}

interface Pattern {
  title: string;
  count: number;
  questions: Question[];
}

const LeetCodePatterns = () => {
  const [sections, setSections] = useState<Pattern[]>([]);
  const [openSectionTitle, setOpenSectionTitle] = useState<string | null>(null);
  const [checkedByProblem, setCheckedByProblem] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch('/questions.json')
      .then(response => response.json())
      .then((data: Pattern[]) => setSections(data));

    const savedChecked = localStorage.getItem('checkedQuestions');
    if (savedChecked) {
      setCheckedByProblem(JSON.parse(savedChecked));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('checkedQuestions', JSON.stringify(checkedByProblem));
  }, [checkedByProblem]);

  const toggleSection = (sectionTitle: string) => {
    setOpenSectionTitle(openSectionTitle === sectionTitle ? null : sectionTitle);
  };

  const handleCheckChange = (problemTitle: string) => {
    setCheckedByProblem(prev => ({
      ...prev,
      [problemTitle]: !prev[problemTitle],
    }));
  };

  const getDifficultyClass = (difficulty: 'Easy' | 'Medium' | 'Hard') => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Hard':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-zinc-50 text-zinc-700 border-zinc-200';
    }
  };

  const getDifficultyIcon = (difficulty: 'Easy' | 'Medium' | 'Hard') => {
    switch (difficulty) {
      case 'Easy':
        return '🟢';
      case 'Medium':
        return '🟡';
      case 'Hard':
        return '🔴';
      default:
        return '⚪';
    }
  };

  const completedCount = Object.values(checkedByProblem).filter(Boolean).length;
  const totalQuestions = sections.reduce((sum, section) => sum + section.count, 0);

  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white overflow-hidden shadow-lg rounded-2xl border border-zinc-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 bg-gradient-to-br from-stone-500 to-neutral-600 rounded-2xl shadow-lg flex items-center justify-center">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
              <div className="ml-6 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-zinc-600 truncate">Total Patterns</dt>
                  <dd className="text-2xl font-bold text-neutral-800">{sections.length}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-lg rounded-2xl border border-zinc-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-lg flex items-center justify-center">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="ml-6 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-zinc-600 truncate">Completed</dt>
                  <dd className="text-2xl font-bold text-neutral-800">{completedCount}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-lg rounded-2xl border border-zinc-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div className="p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl shadow-lg flex items-center justify-center">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
              <div className="ml-6 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-zinc-600 truncate">Total Questions</dt>
                  <dd className="text-2xl font-bold text-neutral-800">{totalQuestions}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pattern Sections */}
      <div className="space-y-8">
        {sections.map(section => (
          <div key={section.title} className="bg-white shadow-lg rounded-2xl overflow-hidden border border-zinc-100 hover:shadow-xl transition-all duration-300">
            {/* Section Header */}
            <div className="px-8 py-6 border-b border-zinc-100 bg-gradient-to-r from-zinc-50 to-neutral-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-14 w-14 bg-gradient-to-br from-stone-500 to-neutral-600 rounded-2xl shadow-lg flex items-center justify-center">
                    <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-neutral-800">{section.title}</h3>
                    <p className="text-base text-zinc-600 mt-1">{section.count} questions</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleSection(section.title)}
                  className="inline-flex items-center px-6 py-3 border border-zinc-300 shadow-md text-sm leading-4 font-medium rounded-xl text-zinc-700 bg-white hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-stone-500 transition-all duration-200 hover:shadow-lg"
                >
                  {openSectionTitle === section.title ? 'Hide' : 'Show'} Questions
                  <svg
                    className={`ml-2 h-4 w-4 transform transition-transform duration-200 ${openSectionTitle === section.title ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
              </div>
            </div>

            {/* Questions Grid */}
            {openSectionTitle === section.title && (
              <div className="px-8 py-8 bg-gradient-to-br from-zinc-50 to-neutral-50">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.questions.map(question => (
                    <div key={`${section.title}::${question.problem}`} className="bg-white rounded-2xl border border-zinc-200 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <div className="flex items-start justify-between mb-4">
                        <h4 className="text-sm font-semibold text-neutral-800 line-clamp-2 leading-relaxed">{question.problem}</h4>
                        <div className="flex-shrink-0 ml-3">
                          <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold border ${getDifficultyClass(question.difficulty)}`}>
                            {getDifficultyIcon(question.difficulty)} {question.difficulty}
                          </span>
                        </div>
                      </div>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center text-sm">
                          <span className="font-semibold text-zinc-700 mr-3">Pattern:</span>
                          <span className="bg-stone-100 text-stone-700 px-3 py-1.5 rounded-lg font-medium">{question.pattern}</span>
                        </div>
                        <div className="text-sm text-zinc-600 leading-relaxed">
                          <span className="font-semibold text-zinc-700 mr-3">Concepts:</span>
                          <span className="text-zinc-600">{question.concepts}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
                        <label className="flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={!!checkedByProblem[question.problem]}
                            onChange={() => handleCheckChange(question.problem)}
                            className="h-5 w-5 text-stone-600 focus:ring-stone-500 border-zinc-300 rounded-lg transition-colors duration-200"
                          />
                          <span className="ml-3 text-sm font-medium text-zinc-700">Completed</span>
                        </label>
                        
                        <div className="flex space-x-3">
                          <button className="text-sm text-stone-600 hover:text-stone-800 font-medium hover:bg-stone-100 px-3 py-1.5 rounded-lg transition-all duration-200">
                            Practice
                          </button>
                          <button className="text-sm text-zinc-500 hover:text-zinc-700 hover:bg-zinc-100 px-3 py-1.5 rounded-lg transition-all duration-200">
                            Notes
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeetCodePatterns;
import React, { useState, useEffect } from 'react';
import { Plus, X, Zap, Star, Clock } from 'lucide-react';

type Priority = 'high' | 'medium' | 'low';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  priority: Priority;
}

const FuturisticTodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Design quantum interface", completed: false, priority: "high" },
    { id: 2, text: "Optimize neural pathways", completed: true, priority: "medium" },
    { id: 3, text: "Deploy to cloud matrix", completed: false, priority: "low" }
  ]);
  const [newTodo, setNewTodo] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [completedOpen, setCompletedOpen] = useState(false);
  const [completedSearch, setCompletedSearch] = useState('');

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text: newTodo,
        completed: false,
        priority
      }]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const getPriorityColor = (priority: 'high' | 'medium' | 'low') => {
    switch(priority) {
      case 'high': return 'from-red-500/30 to-pink-500/30 border-red-400/40';
      case 'medium': return 'from-blue-500/30 to-cyan-500/30 border-cyan-400/40';
      case 'low': return 'from-green-500/30 to-emerald-500/30 border-emerald-400/40';
      default: return 'from-blue-500/30 to-cyan-500/30 border-cyan-400/40';
    }
  };

  const getPriorityIcon = (priority: Priority) => {
    switch(priority) {
      case 'high': return <Zap className="w-4 h-4" />;
      case 'medium': return <Star className="w-4 h-4" />;
      case 'low': return <Clock className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/50 to-slate-900 p-8">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-pink-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black bg-gradient-to-r from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent mb-4 tracking-tight">
            NEXUS TASKS
          </h1>
          <p className="text-slate-400 text-lg">Neural-enhanced productivity interface</p>
          <div className="w-32 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Add Todo Section */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 mb-8 shadow-2xl">
          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder="Initialize new task protocol..."
                className="flex-1 bg-black/20 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
                onKeyPress={(e) => e.key === 'Enter' && addTodo()}
              />
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="bg-black/20 border border-white/20 rounded-2xl px-4 py-4 text-white focus:outline-none focus:border-cyan-400/50 transition-all duration-300"
              >
                <option value="low" className="bg-slate-800">Low Priority</option>
                <option value="medium" className="bg-slate-800">Medium Priority</option>
                <option value="high" className="bg-slate-800">High Priority</option>
              </select>
            </div>
            <button
              onClick={addTodo}
              className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 flex items-center justify-center gap-3"
            >
              <Plus className="w-5 h-5" />
              DEPLOY TASK
            </button>
          </div>
        </div>

        {/* Active Todo List */}
        <div className="space-y-4">
          {todos.filter(t => !t.completed).map((todo, index) => (
            <div
              key={todo.id}
              className={`backdrop-blur-xl bg-gradient-to-r ${getPriorityColor(todo.priority)} border rounded-2xl p-6 shadow-xl transition-all duration-500 transform hover:scale-[1.02]`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-6">
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all duration-300 border-white/30 hover:border-cyan-400/50 hover:bg-cyan-400/10`}
                >
                </button>

                <div className="flex items-center gap-3 flex-1">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${getPriorityColor(todo.priority)} border`}>
                    {getPriorityIcon(todo.priority)}
                  </div>
                  <span className={`text-lg font-medium transition-all duration-300 text-white`}>
                    {todo.text}
                  </span>
                </div>

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="w-8 h-8 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 flex items-center justify-center hover:bg-red-500/30 hover:border-red-400/50 transition-all duration-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Completed Section */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCompletedOpen(o => !o)}
                className="px-3 py-2 bg-white/5 rounded-lg border border-white/10 text-slate-300 hover:bg-white/6"
              >
                {completedOpen ? 'Hide' : 'Show'} Completed
              </button>
              <span className="text-slate-400">{todos.filter(t => t.completed).length} completed</span>
            </div>
            <input
              type="search"
              placeholder="Search completed..."
              value={completedSearch}
              onChange={(e) => setCompletedSearch(e.target.value)}
              className="bg-black/20 border border-white/10 rounded-full px-4 py-2 text-white placeholder-slate-400"
            />
          </div>

          {completedOpen && (
            <div className="space-y-3">
              {todos.filter(t => t.completed && t.text.toLowerCase().includes(completedSearch.toLowerCase())).map((todo) => (
                <div key={todo.id} className="flex items-center gap-4 bg-white/3 p-3 rounded-lg border border-white/10">
                  <div className="flex-1 text-slate-300">{todo.text}</div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleTodo(todo.id)}
                      className="px-3 py-1 rounded-md bg-emerald-600 text-white"
                    >
                      Restore
                    </button>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="px-3 py-1 rounded-md bg-red-600 text-white"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {todos.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap className="w-12 h-12 text-cyan-400" />
            </div>
            <p className="text-slate-400 text-xl">Neural pathways clear. Ready for new tasks.</p>
          </div>
        )}

        {/* Stats Footer */}
        <div className="mt-12 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6">
          <div className="flex justify-between items-center text-sm">
            <div className="text-slate-400">
              <span className="text-cyan-400 font-bold">{todos.filter(t => !t.completed).length}</span> active protocols
            </div>
            <div className="text-slate-400">
              <span className="text-green-400 font-bold">{todos.filter(t => t.completed).length}</span> completed missions
            </div>
            <div className="text-slate-400">
              System efficiency: <span className="text-purple-400 font-bold">
                {todos.length ? Math.round((todos.filter(t => t.completed).length / todos.length) * 100) : 0}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FuturisticTodoList;
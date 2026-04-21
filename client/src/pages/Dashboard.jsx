import { useState, useEffect } from 'react';
import api from '../api';
import TaskCard from '../components/TaskCard';
import { Plus, Search, Filter, Loader2, ClipboardList, LayoutGrid, List, AlertTriangle, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState('All'); // All, Pending, Completed
    const [viewMode, setViewMode] = useState('grid'); // grid, list

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddTask = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/tasks', { title, description, dueDate });
            setTasks([res.data, ...tasks]);
            setTitle('');
            setDescription('');
            setDueDate('');
            setIsAdding(false);
        } catch (err) {
            console.error(err);
        }
    };

    const handleToggleStatus = async (task) => {
        try {
            const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
            const res = await api.put(`/tasks/${task._id}`, { status: newStatus });
            setTasks(tasks.map(t => t._id === task._id ? res.data : t));
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             task.description?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = filter === 'All' || task.status === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="max-w-7xl mx-auto px-6 pb-12">
            {/* Header Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-4xl font-bold mb-2 theme-text">My Tasks</h1>
                    <p className="theme-text-muted font-medium">You have {tasks.filter(t => t.status === 'Pending').length} pending tasks</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-4">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 theme-text-muted" />
                        <input 
                            type="text"
                            placeholder="Search tasks..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-slate-800/10 border border-slate-700/20 rounded-xl py-2.5 pl-11 pr-4 text-sm theme-text focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                        />
                    </div>

                    <div className="flex bg-slate-800/10 border border-slate-700/20 rounded-xl p-1">
                        <button 
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-primary/20 text-primary' : 'theme-text-muted hover:theme-text'}`}
                        >
                            <LayoutGrid className="w-4 h-4" />
                        </button>
                        <button 
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-primary/20 text-primary' : 'theme-text-muted hover:theme-text'}`}
                        >
                            <List className="w-4 h-4" />
                        </button>
                    </div>

                    <button 
                        onClick={() => setIsAdding(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold transition-all shadow-lg shadow-primary/30"
                    >
                        <Plus className="w-5 h-5" />
                        Add New Task
                    </button>
                </div>
            </div>

            {/* Warning Alert Message */}
            <AnimatePresence>
                {tasks.filter(t => t.status === 'Pending').length > 0 && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginBottom: 32 }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-center gap-4 text-amber-500">
                            <div className="p-2 bg-amber-500/20 rounded-xl">
                                <AlertTriangle className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-sm font-bold">Pending Tasks Warning</h4>
                                <p className="text-xs opacity-80">You still have {tasks.filter(t => t.status === 'Pending').length} tasks to complete. Keep up the good work!</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Filter Tabs */}
            <div className="flex gap-2 mb-8 border-b border-slate-700/20 pb-px overflow-x-auto no-scrollbar">
                {['All', 'Pending', 'Completed'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setFilter(tab)}
                        className={`px-6 py-3 text-sm font-semibold transition-all relative whitespace-nowrap ${
                            filter === tab ? 'text-primary' : 'theme-text-muted hover:theme-text'
                        }`}
                    >
                        {tab}
                        {filter === tab && (
                            <motion.div 
                                layoutId="activeTab" 
                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                            />
                        )}
                        <span className="ml-2 px-1.5 py-0.5 bg-slate-800/10 rounded-md text-[10px] font-bold">
                            {tab === 'All' ? tasks.length : tasks.filter(t => t.status === tab).length}
                        </span>
                    </button>
                ))}
            </div>

            {/* Content Area */}
            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-24 gap-4">
                    <Loader2 className="w-10 h-10 text-primary animate-spin" />
                    <p className="theme-text-muted font-medium">Fetching your tasks...</p>
                </div>
            ) : filteredTasks.length > 0 ? (
                <motion.div 
                    layout
                    className={viewMode === 'grid' 
                        ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
                        : "flex flex-col gap-4 max-w-4xl mx-auto"
                    }
                >
                    <AnimatePresence mode='popLayout'>
                        {filteredTasks.map(task => (
                            <TaskCard 
                                key={task._id} 
                                task={task} 
                                onToggleStatus={handleToggleStatus}
                                onDelete={handleDeleteTask}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>
            ) : (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-32 theme-card rounded-3xl border-dashed"
                >
                    <div className="p-6 bg-primary/10 rounded-full mb-6">
                        <ClipboardList className="w-12 h-12 text-primary/60" />
                    </div>
                    <h3 className="text-xl font-bold theme-text mb-2">No tasks found</h3>
                    <p className="theme-text-muted max-w-xs text-center">
                        {searchQuery || filter !== 'All' 
                            ? "Try adjusting your filters or search query" 
                            : "Your task list is empty. Start by adding a new one!"}
                    </p>
                    <button 
                        onClick={() => setIsAdding(true)}
                        className="mt-8 text-primary font-bold hover:underline underline-offset-8"
                    >
                        Create your first task
                    </button>
                </motion.div>
            )}

            {/* Add Task Modal */}
            <AnimatePresence>
                {isAdding && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsAdding(false)}
                            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
                        />
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="w-full max-w-lg p-8 rounded-3xl relative z-10 theme-card shadow-2xl"
                        >
                            <h2 className="text-2xl font-bold theme-text mb-6 flex items-center gap-3">
                                <span className="p-2 bg-primary/20 rounded-xl">
                                    <Plus className="w-5 h-5 text-primary" />
                                </span>
                                Create New Task
                            </h2>

                            <form onSubmit={handleAddTask} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium theme-text-muted ml-1">Title</label>
                                    <input 
                                        type="text" 
                                        required
                                        autoFocus
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        className="w-full bg-slate-800/10 border border-slate-700/20 rounded-xl py-3 px-4 theme-text focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                        placeholder="What needs to be done?"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium theme-text-muted ml-1">Description (Optional)</label>
                                    <textarea 
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        className="w-full bg-slate-800/10 border border-slate-700/20 rounded-xl py-3 px-4 theme-text focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all min-h-[120px] resize-none"
                                        placeholder="Add more details about this task..."
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium theme-text-muted ml-1">Due Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 theme-text-muted" />
                                        <input 
                                            type="datetime-local" 
                                            value={dueDate}
                                            onChange={(e) => setDueDate(e.target.value)}
                                            className="w-full bg-slate-800/10 border border-slate-700/20 rounded-xl py-3 pl-12 pr-4 theme-text focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-2">
                                    <button 
                                        type="button"
                                        onClick={() => setIsAdding(false)}
                                        className="flex-1 py-3 theme-text-muted font-bold hover:theme-text transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit"
                                        className="flex-1 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold transition-all shadow-lg shadow-primary/20"
                                    >
                                        Create Task
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Dashboard;

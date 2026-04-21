import { CheckCircle, Circle, Trash2, Clock, FileText, AlertTriangle, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const TaskCard = ({ task, onToggleStatus, onDelete }) => {
    const isCompleted = task.status === 'Completed';
    const isOverdue = !isCompleted && task.dueDate && new Date(task.dueDate) < new Date();

    const handleDelete = () => {
        if (!isCompleted) {
            const confirmed = window.confirm(`Warning: The task "${task.title}" is not completed yet. Are you sure you want to delete it?`);
            if (!confirmed) return;
        }
        onDelete(task._id);
    };

    return (
        <motion.div 
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`p-5 rounded-2xl group transition-all theme-card border ${isCompleted ? 'border-emerald-500/20 bg-emerald-500/5' : 'hover:border-primary/30'}`}
        >
            <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                        <button 
                            onClick={() => onToggleStatus(task)}
                            className={`transition-colors ${isCompleted ? 'text-emerald-500' : 'theme-text-muted hover:text-primary'}`}
                        >
                            {isCompleted ? <CheckCircle className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                        </button>
                        <h3 className={`font-semibold text-lg ${isCompleted ? 'line-through opacity-50 theme-text' : 'theme-text'}`}>
                            {task.title}
                        </h3>
                    </div>
                    {task.description && (
                        <div className="flex items-start gap-2 ml-8 mb-4">
                            <FileText className="w-4 h-4 theme-text-muted mt-1 flex-shrink-0" />
                            <p className="theme-text-muted text-sm leading-relaxed">{task.description}</p>
                        </div>
                    )}
                    
                    {!isCompleted && (
                        <div className={`ml-8 mb-4 flex items-center gap-2 p-2 border rounded-lg text-[11px] font-medium ${isOverdue ? 'bg-red-500/10 border-red-500/20 text-red-500 animate-pulse' : 'bg-amber-500/5 border-amber-500/10 text-amber-500/80 animate-pulse'}`}>
                             <AlertTriangle className="w-3.5 h-3.5" />
                             {isOverdue ? 'FAILURE: This task is overdue!' : 'Attention: This task is still awaiting completion.'}
                        </div>
                    )}

                    <div className="flex items-center gap-4 ml-8 flex-wrap">
                        <div className="flex items-center gap-1.5 text-xs theme-text-muted font-medium">
                            <Clock className="w-3.5 h-3.5" />
                            Created: {new Date(task.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </div>
                        
                        {task.dueDate && (
                            <div className={`flex items-center gap-1.5 text-xs font-bold ${isOverdue ? 'text-red-500' : 'theme-text-muted'}`}>
                                <Calendar className="w-3.5 h-3.5" />
                                Due: {new Date(task.dueDate).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                            </div>
                        )}

                        <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold border ${
                            isCompleted 
                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' 
                            : isOverdue
                                ? 'bg-red-500/10 text-red-500 border-red-500/20'
                                : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                        }`}>
                            {isOverdue ? 'Overdue' : task.status}
                        </span>
                    </div>
                </div>

                <button 
                    onClick={handleDelete}
                    className={`p-2 theme-text-muted hover:text-accent hover:bg-accent/10 rounded-xl transition-all ${isCompleted ? 'opacity-70 group-hover:opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                    title="Delete this task"
                >
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>
        </motion.div>
    );
};

export default TaskCard;

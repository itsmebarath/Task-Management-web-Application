import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Mail, Lock, User, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-dark w-full max-w-md p-8 rounded-3xl theme-card"
            >
                <div className="text-center mb-8">
                    <div className="inline-flex p-3 rounded-2xl bg-primary/10 text-primary mb-4">
                        <UserPlus className="w-8 h-8" />
                    </div>
                    <h1 className="text-3xl font-bold mb-2 theme-text">Create Account</h1>
                    <p className="theme-text-muted">Join Task Management and start organizing today</p>
                </div>

                {error && (
                    <div className="bg-accent/10 border border-accent/20 text-accent p-4 rounded-xl mb-6 flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm font-medium">{error}</span>
                    </div>
                )}

                <form onSubmit={async (e) => {
                    e.preventDefault();
                    setError('');
                    setIsLoading(true);
                    try {
                        await register(username, email, password);
                        navigate('/');
                    } catch (err) {
                        setError(err.response?.data?.message || 'Failed to register. Please try again.');
                    } finally {
                        setIsLoading(false);
                    }
                }} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium theme-text-muted ml-1">Username</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 theme-text-muted" />
                            <input 
                                type="text" 
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-slate-800/10 border border-slate-700/20 rounded-xl py-3 pl-12 pr-4 theme-text focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                                placeholder="Johndoe"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium theme-text-muted ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 theme-text-muted" />
                            <input 
                                type="email" 
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-800/10 border border-slate-700/20 rounded-xl py-3 pl-12 pr-4 theme-text focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                                placeholder="name@example.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium theme-text-muted ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 theme-text-muted" />
                            <input 
                                type="password" 
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-800/10 border border-slate-700/20 rounded-xl py-3 pl-12 pr-4 theme-text focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button 
                        type="submit"
                        disabled={isLoading}
                        className="w-full mt-4 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group disabled:opacity-70"
                    >
                        {isLoading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                Get Started
                                <UserPlus className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            </>
                        )}
                    </button>
                </form>

                <p className="text-center mt-8 theme-text-muted">
                    Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Log In</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Register;

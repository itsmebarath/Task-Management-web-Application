import { LogOut, ListTodo, User as UserIcon, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass sticky top-0 z-50 px-6 py-4 mb-8 border-b border-slate-700/10">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                    <div className="bg-primary/20 p-2 rounded-lg">
                        <ListTodo className="text-primary w-6 h-6" />
                    </div>
                    <span className="text-xl font-bold title-gradient">Task Management</span>
                </div>

                <div className="flex items-center gap-4">
                    <button 
                        onClick={toggleTheme}
                        className="p-2 rounded-xl bg-slate-800/10 hover:bg-slate-800/20 theme-text-muted hover:theme-text transition-all mr-2"
                        title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                    >
                        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    </button>

                    {user ? (
                        <>
                            <div className="flex items-center gap-2 theme-text-muted">
                                <UserIcon className="w-5 h-5 opacity-70" />
                                <span className="text-sm font-medium">{user.username}</span>
                            </div>
                            <button 
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/10 hover:bg-slate-800/20 theme-text-muted hover:theme-text transition-all border border-slate-700/10"
                            >
                                <LogOut className="w-4 h-4" />
                                <span className="text-sm">Logout</span>
                            </button>
                        </>
                    ) : (
                        <div className="flex gap-4">
                            <button 
                                onClick={() => navigate('/login')}
                                className="theme-text-muted hover:theme-text transition-colors font-medium"
                            >
                                Login
                            </button>
                            <button 
                                onClick={() => navigate('/register')}
                                className="px-5 py-2 bg-primary hover:bg-primary-dark text-white rounded-full transition-all shadow-lg shadow-primary/20"
                            >
                                Register
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

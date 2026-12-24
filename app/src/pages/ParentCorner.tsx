import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Footer } from "../Components/Footer";
import { Eye, EyeOff } from "lucide-react";
import axios from 'axios';

export const ParentCorner = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formStatus, setFormStatus] = useState({ loading: false, success: '', error: '' });

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus({ loading: true, success: '', error: '' });

    if (!email || !password) {
      setFormStatus({ loading: false, success: '', error: 'Please fill in both email and password.' });
      return;
    }

    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      // On successful login, store user info and token
      localStorage.setItem('userInfo', JSON.stringify(data));
      setFormStatus({ loading: false, success: 'Login successful! Redirecting...', error: '' });

      // Redirect to a dashboard or home page after a short delay
      setTimeout(() => {
        navigate('/'); // Or navigate to a dedicated parent dashboard
      }, 1500);

    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'An unexpected error occurred. Please try again.';
      setFormStatus({ loading: false, success: '', error: errorMessage });
    }
  };

  return (
    <div>
      {/* PAGE BANNER */}
      <div className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">
        <span className="block text-[11px] font-bold uppercase tracking-[2.3px] text-[#f97316]">
          FOR PARENTS
        </span>
        <h1 className="text-4xl md:text-6xl font-bold">
          Parent Corner
        </h1>
        <p className="max-w-3xl">
          Your gateway to staying connected with your child's learning journey at Raynott International School.
        </p>
      </div>

      {/* PARENT LOGIN SECTION */}
      <section className="py-10 md:py-20 bg-white">
        <div className="mx-auto max-w-lg px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#172554]">Parent Portal Login</h2>
            <p className="mt-4 text-slate-600">
              Access your parent portal to stay connected with your child's learning journey.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                  Parent Email / Username
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    id="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 rounded-md border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                  Password
                </label>
                <div className="mt-1 relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-3 rounded-md border border-slate-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 text-[#f97316] focus:ring-[#f97316]"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-700">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <Link to="#" className="font-medium text-[#f97316] hover:text-[#e78441]">
                    Forgot your password?
                  </Link>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={formStatus.loading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#172554] hover:bg-[#305c9a] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#172554] disabled:opacity-50"
                >
                  {formStatus.loading ? 'Logging in...' : 'Log In'}
                </button>
              </div>
            </form>

            {formStatus.success && (
              <div className="mt-4 text-center text-sm font-medium text-green-600">
                {formStatus.success}
              </div>
            )}
            {formStatus.error && (
              <div className="mt-4 text-center text-sm font-medium text-red-600">
                {formStatus.error}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
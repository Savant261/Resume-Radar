import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Radar, ArrowRight, Eye, EyeOff } from 'lucide-react';
import heroImg from '../assets/hero/hero-main.jpeg';
import './AuthPage.css';

export default function AuthPage() {
  const location = useLocation();
  const [isSignUp, setIsSignUp] = useState(location.pathname === '/signup');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <motion.div
      className="auth-wrapper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className={`auth-container ${isSignUp ? 'auth-active' : ''}`}>

        {/* ═══════════════════════════ */}
        {/* SIGN UP FORM              */}
        {/* ═══════════════════════════ */}
        <div className="auth-form-container auth-signup">
          <motion.form
            className="auth-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Link to="/" className="auth-logo">
              <div className="auth-logo-icon">
                <Radar style={{ width: 18, height: 18, color: 'white' }} />
              </div>
              <span className="auth-logo-text">ResumeRadar</span>
            </Link>

            <h1 className="auth-heading">Get Started Free</h1>
            <p className="auth-subheading">Create your account and start screening smarter</p>

            <button type="button" className="auth-social-btn">
              <svg viewBox="0 0 48 48" width="18" height="18">
                <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
                <path fill="#FF3D00" d="m6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"/>
                <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
                <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/>
              </svg>
              Continue with Google
            </button>

            <div className="auth-divider"><span>or</span></div>

            <div className="auth-fields-row">
              <div className="auth-field">
                <label className="auth-label">FULL NAME</label>
                <input type="text" placeholder="John Doe" className="auth-input" />
              </div>
              <div className="auth-field">
                <label className="auth-label">WORK EMAIL</label>
                <input type="email" placeholder="you@company.com" className="auth-input" />
              </div>
            </div>

            <div className="auth-fields-row">
              <div className="auth-field">
                <label className="auth-label">COMPANY</label>
                <input type="text" placeholder="Your organization" className="auth-input" />
              </div>
              <div className="auth-field">
                <label className="auth-label">YOUR ROLE</label>
                <select className="auth-input auth-select" defaultValue="">
                  <option value="" disabled>Select role</option>
                  <option value="recruiter">Recruiter</option>
                  <option value="hr_manager">HR Manager</option>
                  <option value="hiring_manager">Hiring Manager</option>
                  <option value="job_seeker">Job Seeker</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="auth-field auth-field-password">
              <label className="auth-label">PASSWORD</label>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className="auth-input"
              />
              <button type="button" className="auth-eye-btn" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div className="auth-field auth-field-password">
              <label className="auth-label">CONFIRM PASSWORD</label>
              <input
                type={showConfirm ? 'text' : 'password'}
                placeholder="••••••••"
                className="auth-input"
              />
              <button type="button" className="auth-eye-btn" onClick={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <button type="submit" className="auth-submit-btn">
              Create Account <ArrowRight size={16} />
            </button>

            <p className="auth-terms">
              By signing up, you agree to our <a href="#">Terms</a> and <a href="#">Privacy Policy</a>
            </p>

            <p className="auth-switch-mobile">
              Already have an account?{' '}
              <button type="button" onClick={() => setIsSignUp(false)}>Sign In</button>
            </p>
          </motion.form>
        </div>

        {/* ═══════════════════════════ */}
        {/* SIGN IN FORM              */}
        {/* ═══════════════════════════ */}
        <div className="auth-form-container auth-signin">
          <motion.form
            className="auth-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Link to="/" className="auth-logo">
              <div className="auth-logo-icon">
                <Radar style={{ width: 18, height: 18, color: 'white' }} />
              </div>
              <span className="auth-logo-text">ResumeRadar</span>
            </Link>

            <h1 className="auth-heading">Welcome back</h1>
            <p className="auth-subheading">Sign in to your screening dashboard</p>

            <button type="button" className="auth-social-btn">
              <svg viewBox="0 0 48 48" width="18" height="18">
                <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
                <path fill="#FF3D00" d="m6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"/>
                <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
                <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/>
              </svg>
              Continue with Google
            </button>

            <div className="auth-divider"><span>or</span></div>

            <div className="auth-field">
              <label className="auth-label">EMAIL</label>
              <input type="email" placeholder="you@company.com" className="auth-input" />
            </div>
            <div className="auth-field auth-field-password">
              <label className="auth-label">PASSWORD</label>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className="auth-input"
              />
              <button type="button" className="auth-eye-btn" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <a href="#" className="auth-forgot">Forgot password?</a>

            <button type="submit" className="auth-submit-btn">
              Sign In <ArrowRight size={16} />
            </button>

            <p className="auth-bottom-link">
              Don't have an account?{' '}
              <button type="button" onClick={() => setIsSignUp(true)}>Sign up free</button>
            </p>

            <p className="auth-switch-mobile">
              Don't have an account?{' '}
              <button type="button" onClick={() => setIsSignUp(true)}>Sign Up</button>
            </p>
          </motion.form>
        </div>

        {/* ═══════════════════════════ */}
        {/* BRANDED OVERLAY PANEL     */}
        {/* ═══════════════════════════ */}
        <div className="auth-overlay-container">
          <div className="auth-overlay">
            <div className="auth-overlay-bg" style={{ backgroundImage: `url(${heroImg})` }} />
            <div className="auth-overlay-gradient" />

            {/* Left panel — shown when Sign Up active */}
            <div className="auth-overlay-panel auth-overlay-left">
              <div className="auth-overlay-badge">
                <span className="auth-badge-dot" />
                AI screening active
              </div>

              <h2 className="auth-overlay-heading">
                Welcome back,<br />let's screen.
              </h2>
              <p className="auth-overlay-text">
                AI-powered resume screening that finds the right candidates — not just keyword matches.
              </p>
              <button className="auth-overlay-btn" onClick={() => setIsSignUp(false)}>
                Sign In <ArrowRight size={16} />
              </button>

              <div className="auth-overlay-stats">
                <div className="auth-stat">
                  <span className="auth-stat-num">3×</span>
                  <span className="auth-stat-label">Faster<br />screening</span>
                </div>
                <div className="auth-stat">
                  <span className="auth-stat-num">94%</span>
                  <span className="auth-stat-label">Match<br />accuracy</span>
                </div>
                <div className="auth-stat">
                  <span className="auth-stat-num">10k+</span>
                  <span className="auth-stat-label">Resumes<br />screened</span>
                </div>
              </div>
            </div>

            {/* Right panel — shown when Sign In active */}
            <div className="auth-overlay-panel auth-overlay-right">
              <div className="auth-overlay-badge">
                <span className="auth-badge-dot" />
                AI screening active
              </div>

              <h2 className="auth-overlay-heading">
                Screen smarter,<br />hire faster.
              </h2>
              <p className="auth-overlay-text">
                AI-powered resume screening that finds the right candidates — not just keyword matches.
              </p>
              <button className="auth-overlay-btn" onClick={() => setIsSignUp(true)}>
                Create free account <ArrowRight size={16} />
              </button>

              <div className="auth-overlay-stats">
                <div className="auth-stat">
                  <span className="auth-stat-num">3×</span>
                  <span className="auth-stat-label">Faster<br />screening</span>
                </div>
                <div className="auth-stat">
                  <span className="auth-stat-num">94%</span>
                  <span className="auth-stat-label">Match<br />accuracy</span>
                </div>
                <div className="auth-stat">
                  <span className="auth-stat-num">10k+</span>
                  <span className="auth-stat-label">Resumes<br />screened</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

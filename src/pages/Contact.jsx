import { useState } from 'react';
import { User, Mail, Phone, ShieldCheck, CheckCircle2, Loader2 } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) tempErrors.email = 'Valid email is required';
    if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) tempErrors.phone = 'Valid phone number required';
    if (formData.password.length < 8) tempErrors.password = 'Password must be at least 8 characters';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when user types
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({ name: '', email: '', phone: '', password: '' });
      }, 1500);
    }
  };

  const getPasswordStrength = () => {
    const val = formData.password;
    let score = 0;
    if (val.length >= 8) score++;
    if (val.match(/[A-Z]/)) score++;
    if (val.match(/[0-9]/)) score++;
    if (val.match(/[^A-Za-z0-9]/)) score++;
    
    if (val.length === 0) return { width: '0%', color: 'transparent' };
    if (score <= 1) return { width: '25%', color: 'var(--error)' };
    if (score === 2) return { width: '50%', color: 'var(--earth-tone)' };
    if (score === 3) return { width: '75%', color: '#9CCC65' };
    return { width: '100%', color: 'var(--tech-accent)' };
  };

  const strength = getPasswordStrength();

  return (
    <div className="contact-page">
      <div className="container contact-container">
        <div className="form-wrapper">
          <div className="form-header text-center">
            <h2>Developer Sign Up</h2>
            <p>Join the waitlist for exclusive beta access to the CaneVision API.</p>
          </div>

          {isSuccess ? (
            <div className="success-message">
              <CheckCircle2 size={40} />
              <h3>Access Requested!</h3>
              <p>Welcome to the future of AgriTech. We will be in touch shortly.</p>
              <button className="btn primary-btn mt-4" onClick={() => setIsSuccess(false)}>Submit Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className={`form-group ${errors.name ? 'invalid' : ''}`}>
                <label>Full Name</label>
                <div className="input-wrapper">
                  <User className="input-icon" size={20} />
                  <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Dr. Jane Doe" />
                </div>
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className={`form-group ${errors.email ? 'invalid' : ''}`}>
                <label>Work Email</label>
                <div className="input-wrapper">
                  <Mail className="input-icon" size={20} />
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="jane@agritech.com" />
                </div>
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className={`form-group ${errors.phone ? 'invalid' : ''}`}>
                <label>Phone Number</label>
                <div className="input-wrapper">
                  <Phone className="input-icon" size={20} />
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 123-4567" />
                </div>
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>

              <div className={`form-group ${errors.password ? 'invalid' : ''}`}>
                <label>Account Password</label>
                <div className="input-wrapper">
                  <ShieldCheck className="input-icon" size={20} />
                  <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" />
                </div>
                <div className="password-strength">
                  <div className="strength-bar" style={{ width: strength.width, backgroundColor: strength.color }}></div>
                </div>
                {errors.password && <span className="error-text">{errors.password}</span>}
              </div>

              <button type="submit" className="btn primary-btn submit-btn" disabled={isSubmitting}>
                {isSubmitting ? <><Loader2 className="spin mr-2" size={20} /> Processing...</> : 'Request Access'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

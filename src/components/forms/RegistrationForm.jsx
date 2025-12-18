import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../../services/AuthService';
import "./RegistrationForm.css";
import { AuthContext } from '../../context/AuthContext';



const RegistrationForm = () => {
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);

    const [formData, setFormData] = useState({
        username: "",
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        mobile: "",
        bankName: "",
        accountNumber: "",
        ifsc: "",
        upiId: "",
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        // Validation
        if (!formData.username.trim()) { setError('Please provide a username.'); return; }
        if (!/^[0-9]{10}$/.test(formData.mobile)) { setError('Enter a valid 10-digit mobile number.'); return; }
        if (formData.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
        if (formData.password !== formData.confirmPassword) { setError('Passwords do not match.'); return; }
        if (formData.accountNumber && !/^[0-9]{6,20}$/.test(formData.accountNumber)) { setError('Enter a valid account number.'); return; }
        if (formData.ifsc && !/^[A-Za-z]{4}[0-9A-Za-z]{7}$/.test(formData.ifsc)) { setError('Enter a valid IFSC code.'); return; }
        if (formData.upiId && !/@/.test(formData.upiId)) { setError('Enter a valid UPI ID (e.g. name@bank).'); return; }

        try {
            const payload = {
                username: formData.username,
                name: formData.name,
                email: formData.email,
                password: formData.password,
                mobile: formData.mobile,
                bankName: formData.bankName,
                accountNumber: formData.accountNumber,
                ifsc: formData.ifsc,
                upiId: formData.upiId,
            };

            const response = await registerUser(payload);
            // If backend returns created user data, log them in and redirect to dashboard
            const createdUser = response.data?.user || response.data;
            if (createdUser) {
                login(createdUser);
                localStorage.setItem('user', JSON.stringify(createdUser));
                navigate('/dashboard');
                return;
            }
            // fallback: go to login
            navigate('/login', { state: { message: response.data?.message || 'Registration successful. Please log in.' } });
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed');
        }
    };

    return(
        <div className='registration-container'>
            <h1>Create Account</h1>
            {message && <p className = "success">{message}</p>}
            {error && <p className = "error">{error}</p>}  
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                />
                <input 
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                />
                <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile (10 digits)"
                    value={formData.mobile}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    name="bankName"
                    placeholder="Bank Name"
                    value={formData.bankName}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    name="accountNumber"
                    placeholder="Account Number"
                    value={formData.accountNumber}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    name="ifsc"
                    placeholder="IFSC Code"
                    value={formData.ifsc}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    name="upiId"
                    placeholder="UPI ID (e.g. name@bank)"
                    value={formData.upiId}
                    onChange={handleChange}
                />
                <div className="form-actions">
                    <button type="submit" className="btn-save">Save</button>
                    <button type="button" className="btn-cancel" onClick={() => navigate('/login')}>Cancel</button>
                </div>
            </form>
            
        </div>
    )
}


export default RegistrationForm;

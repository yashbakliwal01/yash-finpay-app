import React from 'react'
import {useState} from 'react'
import LoginForm from '../components/forms/LoginForm';
import RegisterPage from './RegisterPage';

const LoginPage = () =>{
    const[showLogin, setShowLogin] = useState(true);
    return showLogin ? (
        <LoginForm onSwitchToRegister={() => setShowLogin(false)} />
    ) : (
        <RegistrationForm onSwitchToLogin={() => setShowLogin(true)} />
    );
};


export default LoginPage;
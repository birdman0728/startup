import React from 'react';
import './index.css';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';
import { AuthState } from './authState';

export function Login({ onAuthChange }) {
  const navigate = useNavigate();

  const handleLogin = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const userName = String(formData.get('email') ?? '');

    onAuthChange(userName, AuthState.Authenticated);
    navigate('/forest');
  };

  return (
    <main>
        <Form onSubmit={handleLogin}>
            <div className="login-controls">
                <p id="login-title">Login to your account</p>
                <Form.Control type="email" name="email" placeholder="Email"></Form.Control>
                <Form.Control type="password" placeholder="Password"></Form.Control>
                <Button variant="primary" type="submit">
                    Login
                </Button>
            </div>
        </Form>
    </main>
  );
}
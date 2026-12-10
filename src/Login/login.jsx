import React from 'react';
import './index.css';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export function Login() {
  return (
    <main>
        <Form>
            <div className="login-controls">
                <p id="login-title">Login to your account</p>
                <Form.Control type="email" placeholder="Email"></Form.Control>
                <Form.Control type="password" placeholder="Password"></Form.Control>
                <Button variant="primary" type="submit">
                    Login
                </Button>
            </div>
        </Form>
    </main>
  );
}

//grab username and set authstate
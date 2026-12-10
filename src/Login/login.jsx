import React from 'react';
import './index.css';

export function Login() {
  return (
    <main>
        <form>
            <div className="login-controls">
                <p id="login-title">Login to your account</p>
                <input type="email" placeholder="Email"></input>
                <input type="password" placeholder="Password"></input>
                <button type="submit">Login</button>
            </div>
        </form>
    </main>
  );
}
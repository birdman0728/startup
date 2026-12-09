import React from 'react';
import './Forest.css';

export function Forest() {
  return (
    <main className="forest-scene">
        <section className="forest-intro">
            <h1 id="page-title">Welcome to your forest!</h1>
            <p>This is where you'll see how many trees have been planted using WebSocket: 1</p>
            <p>Links on tree from database</p>
        </section>

        <div className="tree-side-controls">
            <button className="btn btn-secondary tree-side-button tree-side-button-left" type="button">Last Tree</button>
            <button className="btn btn-secondary tree-side-button tree-side-button-right" type="button">Next Tree</button>
        </div>

        <div className="forest-bottom-controls">
            <input type="text" placeholder="Create a new tree" aria-label="New tree name"></input>
            <button className="btn btn-primary" type="button">Create Tree</button>
            <button className="btn btn-danger" type="button">Cut Tree</button>
        </div>
    </main>
  );
}
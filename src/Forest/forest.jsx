import React from 'react';
import './Forest.css';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export function Forest() {
  return (
    <main className="forest-scene">
        <section className="forest-intro">
            <h1 id="page-title">Welcome to your forest!</h1>
            <p>This is where you'll see how many trees have been planted using WebSocket: 1</p>
            <p>Links on tree from database</p>
        </section>

        <div className="tree-side-controls">
            <Button className="btn btn-secondary tree-side-button tree-side-button-left" type="button">
                Last Tree
            </Button>
            <Button className="btn btn-secondary tree-side-button tree-side-button-right" type="button">
                Next Tree
            </Button>
        </div>

        <div className="forest-bottom-controls">
            <Form.Control type="text" placeholder="Create a new tree" aria-label="New tree name"></Form.Control>
            <Button className="btn btn-primary" type="button">
                Create Tree
            </Button>
            <Button className="btn btn-danger" type="button">
                Cut Tree
            </Button>
        </div>
    </main>
  );
}
import React, { useEffect, useState } from 'react';
import './Forest.css';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { startTreeCountInterval } from './interval';

export function Forest() {
    const [trees, setTrees] = useState([]);
    const [currentTreeIndex, setCurrentTreeIndex] = useState(0);
    const currentTree = trees[currentTreeIndex] ?? trees[0] ?? null;
    const [treesPlanted, setTreesPlanted] = useState(1);

    useEffect(() => {
        const intervalId = startTreeCountInterval(() => {
            setTreesPlanted((count) => count + 1);
        });

        return () => clearInterval(intervalId);
    }, []);

  return (
    <main className="forest-scene">
        <section className="forest-intro">
            <h1 id="page-title">Welcome to your forest!</h1>
            <p>Click Create Tree to start your forest!</p>
        </section>

        <section className="trees-planted">
            Trees Planted: {treesPlanted}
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

export class TreeState {
    static NoTree = new TreeState('no-tree');
    static MultipleTrees = new TreeState('multiple-trees');

  constructor(name) {
    this.name = name;
  }
}
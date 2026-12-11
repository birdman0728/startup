import React, { useEffect, useState } from 'react';
import './Forest.css';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { startTreeCountInterval } from './interval';

const TREE_STORAGE_KEY = 'forestTrees';

function normalizeTrees(savedTrees) {
    if (!Array.isArray(savedTrees)) {
        throw new Error('Saved tree names in localStorage are invalid.');
    }

    return savedTrees.map((tree, index) => {
        if (typeof tree === 'string') {
            return { id: `legacy-${index}`, name: tree, links: [] };
        }

        if (!tree || typeof tree.name !== 'string') {
            throw new Error('Saved tree names in localStorage are invalid.');
        }

        const links = tree.links ?? [];
        if (!Array.isArray(links) || links.some((link) => typeof link !== 'string')) {
            throw new Error('Saved tree links in localStorage are invalid.');
        }

        return {
            id: typeof tree.id === 'string' ? tree.id : `legacy-${index}`,
            name: tree.name,
            links,
        };
    });
}

function normalizeWebUrl(value) {
    const enteredUrl = value.trim();
    const urlWithProtocol = /^https?:\/\//i.test(enteredUrl)
        ? enteredUrl
        : `https://${enteredUrl}`;
    const url = new URL(urlWithProtocol);

    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        throw new Error('Only HTTP and HTTPS links are supported.');
    }

    return url.href;
}

export function Forest() {
    const [trees, setTrees] = useState(() => {
        const savedTrees = window.localStorage.getItem(TREE_STORAGE_KEY);
        if (savedTrees === null) {
            return [];
        }

        return normalizeTrees(JSON.parse(savedTrees));
    });
    const [currentTreeIndex, setCurrentTreeIndex] = useState(0);
    const currentTree = trees[currentTreeIndex] ?? trees[0] ?? null;
    const [treesPlanted, setTreesPlanted] = useState(1);
    const [newTreeName, setNewTreeName] = useState('');
    const [treeNameError, setTreeNameError] = useState('');
    const [newLinkUrl, setNewLinkUrl] = useState('');
    const [linkError, setLinkError] = useState('');
    const [treeSlideDirection, setTreeSlideDirection] = useState(null);
    const [hasOutgoingTree, setHasOutgoingTree] = useState(false);

    const getValidatedLinkUrl = () => {
        try {
            const url = normalizeWebUrl(newLinkUrl);
            setLinkError('');
            return url;
        } catch {
            setLinkError('Enter a valid website URL.');
            return null;
        }
    };

    const navigateTrees = (direction) => {
        if (trees.length < 2 || treeSlideDirection !== null) {
            return;
        }

        const step = direction === 'next' ? 1 : -1;
        setHasOutgoingTree(true);
        setTreeSlideDirection(direction);
        setCurrentTreeIndex((index) => (index + step + trees.length) % trees.length);
    };

    const handleSlideAnimationEnd = () => {
        setHasOutgoingTree(false);
        setTreeSlideDirection(null);
    };

    const handleLastTree = () => navigateTrees('previous');
    const handleNextTree = () => navigateTrees('next');

    const handleDeleteTree = () => {
        if (trees.length === 0) {
            return;
        }
        setHasOutgoingTree(false);
        setTreeSlideDirection(null);
        const remainingTrees = trees.filter((_, index) => index !== currentTreeIndex);
        setTrees(remainingTrees);
        setCurrentTreeIndex(Math.min(currentTreeIndex, Math.max(remainingTrees.length - 1, 0)));
        if (remainingTrees.length === 0) {
            setNewLinkUrl('');
            setLinkError('');
        }
    };

    const handleCreateTree = (event) => {
        event.preventDefault();
        const treeName = newTreeName.trim();

        if (!treeName) {
            setTreeNameError('Enter a name for the tree.');
            return;
        }

        setTreeNameError('');
        setLinkError('');
        setHasOutgoingTree(false);
        setTreeSlideDirection(null);
        setTrees((currentTrees) => [
            ...currentTrees,
            { id: window.crypto.randomUUID(), name: treeName, links: [] },
        ]);
        setCurrentTreeIndex(trees.length);
        setNewTreeName('');
    };

    const handleAddLink = (event) => {
        event.preventDefault();
        if (!currentTree) {
            setLinkError('Create a tree before adding a link.');
            return;
        }

        const url = getValidatedLinkUrl();
        if (!url) {
            return;
        }

        setTrees((currentTrees) =>
            currentTrees.map((tree) =>
                tree.id === currentTree.id
                    ? { ...tree, links: [...tree.links, url] }
                    : tree
            )
        );
        setNewLinkUrl('');
    };

    const handleOpenLink = () => {
        if (!currentTree || currentTree.links.length === 0) {
            setLinkError('This tree has no saved links to open.');
            return;
        }

        setLinkError('');
        currentTree.links.forEach((url) => {
            window.open(url, '_blank', 'noopener,noreferrer');
        });
    };

    useEffect(() => {
        window.localStorage.setItem(TREE_STORAGE_KEY, JSON.stringify(trees));
    }, [trees]);

    useEffect(() => {
        const intervalId = startTreeCountInterval(() => {
            setTreesPlanted((count) => count + 1);
        });

        return () => clearInterval(intervalId);
    }, []);

  return (
    <main className="forest-scene">
        {currentTree && (
            <div className="tree-image-stage" aria-hidden="true">
                {hasOutgoingTree && (
                    <img
                        key={`outgoing-${currentTreeIndex}-${treeSlideDirection}`}
                        className={`tree-image tree-image-outgoing tree-slide-${treeSlideDirection}`}
                        src="/treeAPI.png"
                        alt=""
                    />
                )}
                <img
                    key={`incoming-${currentTreeIndex}-${treeSlideDirection || 'still'}`}
                    className={`tree-image${treeSlideDirection ? ` tree-image-incoming tree-slide-${treeSlideDirection}` : ''}`}
                    src="/treeAPI.png"
                    alt=""
                    onAnimationEnd={handleSlideAnimationEnd}
                />
            </div>
        )}

        <section className="forest-intro">
            <h1 id="page-title">Welcome to your forest!</h1>
            <p style={{ whiteSpace: 'pre-line' }}>
                {currentTree
                    ? `Current tree: ${currentTree.name}`
                    : `Click Create Tree to start your forest!
(you may need to allow pop-ups in your browser settings for this to work)`}
            </p>
            {currentTree?.links.length > 0 && (
                <ul className="tree-links">
                    {currentTree.links.map((link, index) => (
                        <li key={`${currentTree.id}-${index}`}>
                            <a href={link} target="_blank" rel="noopener noreferrer">
                                {link}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </section>

        <section className="trees-planted">
            Trees Planted: {treesPlanted}
        </section>

        {trees.length > 1 && (
            <div className="tree-side-controls">
                <Button className="btn btn-secondary tree-side-button tree-side-button-left" type="button" onClick={handleLastTree} disabled={treeSlideDirection !== null}>
                    Last Tree
                </Button>
                <Button className="btn btn-secondary tree-side-button tree-side-button-right" type="button" onClick={handleNextTree} disabled={treeSlideDirection !== null}>
                    Next Tree
                </Button>
            </div>
        )}

        {currentTree && (
            <Form className="forest-link-controls" onSubmit={handleAddLink}>
                <Form.Control
                    type="text"
                    placeholder="Enter a link"
                    aria-label="Link URL"
                    value={newLinkUrl}
                    isInvalid={Boolean(linkError)}
                    onChange={(event) => {
                        setNewLinkUrl(event.target.value);
                        setLinkError('');
                    }}
                />
                {linkError && (
                    <div className="invalid-feedback d-block" role="alert">
                        {linkError}
                    </div>
                )}
                <Button className="btn btn-primary" type="submit">
                    Add Link
                </Button>
                <Button className="btn btn-secondary" type="button" onClick={handleOpenLink} disabled={currentTree.links.length === 0}>
                    Open
                </Button>
            </Form>
        )}

        <Form className="forest-bottom-controls" onSubmit={handleCreateTree}>
            <Form.Control
                type="text"
                placeholder="Create a new tree"
                aria-label="New tree name"
                value={newTreeName}
                isInvalid={Boolean(treeNameError)}
                onChange={(event) => {
                    setNewTreeName(event.target.value);
                    setTreeNameError('');
                }}
            />
            {treeNameError && (
                <div className="invalid-feedback d-block" role="alert">
                    {treeNameError}
                </div>
            )}
            <Button className="btn btn-primary" type="submit">
                Create Tree
            </Button>
            <Button className="btn btn-danger" type="button" onClick={handleDeleteTree} disabled={trees.length === 0}>
                Cut Tree
            </Button>
        </Form>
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
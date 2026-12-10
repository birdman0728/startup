export class TreeState {
    static NoTree = new TreeState('no-tree');
    static MultipleTrees = new TreeState('multiple-trees');

  constructor(name) {
    this.name = name;
  }
}

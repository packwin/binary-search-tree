class Node {
  constructor(data, left = null, right = null) {
    this.data = data;
    this.left = left;
    this.right = right;
  }
}

export class Tree {
  constructor(array) {
    this.root = this.#buildTree(array);
  }

  #buildTree(array, start = 0, end = array.length - 1) {
    // base case: once we have reached the extents of the array
    if (start > end) return null;

    // get mid point of array and use that as the start
    let mid = Math.floor((start + end) / 2);

    // create node with mid as root
    const root = new Node(array[mid]);

    // recursively calculate mid of left subarray and make it root of left subtree of A
    root.left = this.#buildTree(array, start, mid - 1);
    // recursively calculate mid of right subarray and make it root of right subtree of A
    root.right = this.#buildTree(array, mid + 1, end);

    return root;
  }

  includes(value, node = this.root) {
    if (node === null) return false;
    if (node.data === value) return true;

    return this.includes(value, value > node.data ? node.right : node.left);
  }

  insert(value, node = this.root) {
    if (node === null) {
      this.root = new Node(value);
      return;
    }
    // prevent duplicate values
    if (node !== null && node.data === value) return;

    // base case: once we find a suitable empty (null) .left or .right, set it to value and return
    if (node.left === null && value < node.data) {
      node.left = new Node(value);
      return;
    } else if (node.right === null && value > node.data) {
      node.right = new Node(value);
      return;
    }

    this.insert(value, value > node.data ? node.right : node.left);
  }

  deleteItem(value) {
    this.root = this.#deleteNode(value, this.root);
  }

  #deleteNode(value, node) {
    if (node === null) return null;

    if (node.data === value) {
      // leaf
      if (node.left === null && node.right === null) return null;
      // left children but no right children
      if (node.left && !node.right) {
        return node.left;
      }
      // right children but no left children
      else if (node.right && !node.left) {
        return node.right;
      }
      // both left and right children
      else {
        let prev = node.right;
        let current = node.right;
        while (current) {
          prev = current;
          current = current.left;
        }
        node.data = prev.data;
        node.right = this.#deleteNode(prev.data, node.right);
        return node;
      }
    }

    if (value > node.data) {
      node.right = this.#deleteNode(value, node.right);
    } else {
      node.left = this.#deleteNode(value, node.left);
    }

    return node;
  }

  levelOrderForEach(callback) {
    if (typeof callback != "function")
      throw new TypeError(
        "levelOrderForEach: callback parameter was not defined!",
      );
    if (!this.root) return;

    let queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift();
      callback(node.data);
      if (node.left !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }
  }

  // left -> root -> right
  inOrderForEach(callback, node = this.root) {
    if (typeof callback != "function")
      throw new TypeError(
        "inOrderForEach: callback parameter was not defined!",
      );
    if (!node) return;

    this.inOrderForEach(callback, node.left);
    callback(node.data);
    this.inOrderForEach(callback, node.right);
  }

  // root -> left -> right
  preOrderForEach(callback, node = this.root) {
    if (typeof callback != "function")
      throw new TypeError(
        "preOrderForEach: callback parameter was not defined!",
      );
    if (!node) return;

    callback(node.data);
    this.preOrderForEach(callback, node.left);
    this.preOrderForEach(callback, node.right);
  }

  // left -> right -> root
  postOrderForEach(callback, node = this.root) {
    if (typeof callback != "function")
      throw new TypeError(
        "postOrderForEach: callback parameter was not defined!",
      );
    if (!node) return;

    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node.data);
  }

  height(value) {
    let node = this.root;
    while (node !== null && node.data !== value) {
      node = value > node.data ? node.right : node.left;
    }

    if (node === null) return undefined;

    return this.#getHeight(node);
  }

  #getHeight(node) {
    if (node === null) return -1; // so leaves return 0
    return (
      Math.max(this.#getHeight(node.left), this.#getHeight(node.right)) + 1
    );
  }

  depth(value, node = this.root, depth = 0) {
    if (node === null) return;
    if (node.data === value) return depth;

    depth++;

    return this.depth(value, value > node.data ? node.right : node.left, depth);
  }

  isBalanced(node = this.root) {
    if (node == null) return true;

    const left = this.#getHeight(node.left);
    const right = this.#getHeight(node.right);
    if (Math.abs(left - right) > 1) {
      return false;
    }

    return this.isBalanced(node.left) && this.isBalanced(node.right);
  }

  rebalance() {
    let newArr = [];
    this.inOrderForEach((node) => newArr.push(node));
    this.root = this.#buildTree(newArr);
  }
}

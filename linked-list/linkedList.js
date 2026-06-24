class Node {
    constructor(value = null) {
        this.value = value;
        this.nextNode = null;
    }
}

export class LinkedList {
    constructor() {
        this.headNode = null;
    }

    append(value) {
        const newNode = new Node(value);

        if (this.headNode === null) {
            this.headNode = newNode;
            return;
        }

        let current = this.headNode;

        while (current.nextNode !== null) {
            current = current.nextNode;
        }

        current.nextNode = newNode;
    }

    prepend(value) {
        const newNode = new Node(value);

        newNode.nextNode = this.headNode;
        this.headNode = newNode;
    }

    size() {
        let count = 0;
        let current = this.headNode;

        while (current !== null) {
            count++;
            current = current.nextNode;
        }

        return count;
    }

    head() {
        return this.headNode?.value;
    }

    tail() {
        if (this.headNode === null) return undefined;

        let current = this.headNode;

        while (current.nextNode !== null) {
            current = current.nextNode;
        }

        return current.value;
    }

    at(index) {
        if (index < 0) return undefined;

        let current = this.headNode;
        let currentIndex = 0;

        while (current !== null) {
            if (currentIndex === index) {
                return current.value;
            }

            current = current.nextNode;
            currentIndex++;
        }

        return undefined;
    }

    pop() {
        if (this.headNode === null) return undefined;

        const removedValue = this.headNode.value;
        this.headNode = this.headNode.nextNode;

        return removedValue;
    }

    contains(value) {
        let current = this.headNode;

        while (current !== null) {
            if (current.value === value) {
                return true;
            }

            current = current.nextNode;
        }

        return false;
    }

    findIndex(value) {
        let current = this.headNode;
        let index = 0;

        while (current !== null) {
            if (current.value === value) {
                return index;
            }

            current = current.nextNode;
            index++;
        }

        return -1;
    }

    toString() {
        if (this.headNode === null) {
            return "";
        }

        let current = this.headNode;
        let result = "";

        while (current !== null) {
            result += `( ${current.value} ) -> `;
            current = current.nextNode;
        }

        return result + "null";
    }

    insertAt(index, ...values) {
        if (index < 0 || index > this.size()) {
            throw new RangeError("Index out of bounds");
        }

        if (values.length === 0) return;

        if (index === 0) {
            for (let i = values.length - 1; i >= 0; i--) {
                this.prepend(values[i]);
            }
            return;
        }

        let previous = this.headNode;

        for (let i = 0; i < index - 1; i++) {
            previous = previous.nextNode;
        }

        let next = previous.nextNode;

        for (const value of values) {
            const node = new Node(value);
            previous.nextNode = node;
            previous = node;
        }

        previous.nextNode = next;
    }

    removeAt(index) {
        if (index < 0 || index >= this.size()) {
            throw new RangeError("Index out of bounds");
        }

        if (index === 0) {
            this.headNode = this.headNode.nextNode;
            return;
        }

        let previous = this.headNode;

        for (let i = 0; i < index - 1; i++) {
            previous = previous.nextNode;
        }

        previous.nextNode = previous.nextNode.nextNode;
    }
}
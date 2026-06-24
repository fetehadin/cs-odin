class HashMap {
    constructor(initialCapacity = 16) {
        this.capacity = initialCapacity;
        this.loadFactor = 0.75;
        this.buckets = new Array(this.capacity).fill(null);
        this.size = 0;
    }

    hash(key) {
        let hashCode = 0;
        const prime = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = (prime * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        return hashCode;
    }

    set(key, value) {
        const index = this.hash(key);

        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }

        let node = this.buckets[index];

        // no collision yet
        if (!node) {
            this.buckets[index] = { key, value, next: null };
            this.size++;
        } else {
            let current = node;

            while (true) {
                if (current.key === key) {
                    current.value = value;
                    return;
                }

                if (!current.next) break;

                current = current.next;
            }

            current.next = { key, value, next: null };
            this.size++;
        }

        if (this.size / this.capacity > this.loadFactor) {
            this.resize();
        }
    }

    get(key) {
        const index = this.hash(key);

        let current = this.buckets[index];

        while (current) {
            if (current.key === key) return current.value;
            current = current.next;
        }

        return null;
    }

    has(key) {
        return this.get(key) !== null;
    }

    remove(key) {
        const index = this.hash(key);

        let current = this.buckets[index];
        let prev = null;

        while (current) {
            if (current.key === key) {
                if (!prev) {
                    this.buckets[index] = current.next;
                } else {
                    prev.next = current.next;
                }

                this.size--;
                return true;
            }

            prev = current;
            current = current.next;
        }

        return false;
    }

    length() {
        return this.size;
    }

    clear() {
        this.buckets = new Array(this.capacity).fill(null);
        this.size = 0;
    }

    keys() {
        const result = [];

        for (let bucket of this.buckets) {
            let current = bucket;

            while (current) {
                result.push(current.key);
                current = current.next;
            }
        }

        return result;
    }

    values() {
        const result = [];

        for (let bucket of this.buckets) {
            let current = bucket;

            while (current) {
                result.push(current.value);
                current = current.next;
            }
        }

        return result;
    }

    entries() {
        const result = [];

        for (let bucket of this.buckets) {
            let current = bucket;

            while (current) {
                result.push([current.key, current.value]);
                current = current.next;
            }
        }

        return result;
    }

    resize() {
        const oldBuckets = this.buckets;

        this.capacity *= 2;
        this.buckets = new Array(this.capacity).fill(null);
        this.size = 0;

        for (let bucket of oldBuckets) {
            let current = bucket;

            while (current) {
                this.set(current.key, current.value);
                current = current.next;
            }
        }
    }
}

export { HashMap };
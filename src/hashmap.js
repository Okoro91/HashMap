class HashMap {
  constructor(loadFactor = 0.75, initialCapacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = initialCapacity;
    this.size = 0;
    this.buckets = new Array(this.capacity).fill(null);
  }

  hash(key) {
    if (typeof key !== "string") {
      throw new TypeError("HashMap only accepts string keys");
    }

    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return Math.abs(hashCode);
  }

  _resize() {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.size = 0;
    this.buckets = new Array(this.capacity).fill(null);

    for (const bucket of oldBuckets) {
      if (bucket) {
        for (const [key, value] of bucket) {
          this.set(key, value);
        }
      }
    }
  }

  set(key, value) {
    if (typeof key !== "string") {
      throw new TypeError("HashMap only accepts string keys");
    }

    if (this.size / this.capacity >= this.loadFactor) {
      this._resize();
    }

    const index = this.hash(key);

    if (!this.buckets[index]) {
      this.buckets[index] = [];
    }

    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket[i][1] = value;
        return;
      }
    }

    bucket.push([key, value]);
    this.size++;
  }

  get(key) {
    if (typeof key !== "string") {
      throw new TypeError("HashMap only accepts string keys");
    }

    const index = this.hash(key);
    const bucket = this.buckets[index];

    if (!bucket) return null;

    for (const [storedKey, value] of bucket) {
      if (storedKey === key) {
        return value;
      }
    }

    return null;
  }

  has(key) {
    if (typeof key !== "string") {
      throw new TypeError("HashMap only accepts string keys");
    }

    const index = this.hash(key);
    const bucket = this.buckets[index];

    if (!bucket) return false;

    for (const [storedKey] of bucket) {
      if (storedKey === key) {
        return true;
      }
    }

    return false;
  }

  remove(key) {
    if (typeof key !== "string") {
      throw new TypeError("HashMap only accepts string keys");
    }

    const index = this.hash(key);
    const bucket = this.buckets[index];

    if (!bucket) return false;

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.size--;

        // Remove bucket if empty
        if (bucket.length === 0) {
          this.buckets[index] = null;
        }

        return true;
      }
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
    const keysArray = [];

    for (const bucket of this.buckets) {
      if (bucket) {
        for (const [key] of bucket) {
          keysArray.push(key);
        }
      }
    }

    return keysArray;
  }

  values() {
    const valuesArray = [];

    for (const bucket of this.buckets) {
      if (bucket) {
        for (const [, value] of bucket) {
          valuesArray.push(value);
        }
      }
    }

    return valuesArray;
  }

  entries() {
    const entriesArray = [];

    for (const bucket of this.buckets) {
      if (bucket) {
        for (const entry of bucket) {
          entriesArray.push([...entry]);
        }
      }
    }

    return entriesArray;
  }
}
export default HashMap;

class RandomizedSet {
    private idxMap: Map<number, number> = new Map<number, number>();    
    private values: number[] = [];
    constructor() {}

    /**
     * @param {number} val
     * @return {boolean}
     */
    insert(val: number): boolean {
        if (this.idxMap.has(val)) return false;
        const idx = this.values.length;
        this.idxMap.set(val, idx);
        this.values.push(val);

        return true;
    }

    /**
     * @param {number} val
     * @return {boolean}
     */
    remove(val: number): boolean {
        if (!this.idxMap.has(val)) return false;
        const idx = this.idxMap.get(val)!;
        [this.values[idx], this.values[this.values.length - 1]] = [this.values[this.values.length - 1], this.values[idx]];
        this.values.pop();
        this.idxMap.delete(val);
        this.idxMap.set(this.values[idx], idx);

        return true;
    }

    /**
     * @return {number}
     */
    getRandom(): number {
        return this.values[Math.floor(Math.random() * this.values.length)]
    }
}

/**
 * Your RandomizedSet object will be instantiated and called as such:
 * var obj = new RandomizedSet()
 * var param_1 = obj.insert(val)
 * var param_2 = obj.remove(val)
 * var param_3 = obj.getRandom()
 */

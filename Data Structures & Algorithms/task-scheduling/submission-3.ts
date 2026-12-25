class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks: string[], n: number): number {
        const taskFreqs = new Map<string, number>();
        for (const task of tasks) {
            if (!taskFreqs.has(task)) taskFreqs.set(task, 0);
            taskFreqs.set(task, taskFreqs.get(task)! + 1);
        }

        const pq = new PriorityQueue<[string, number, number]>((a, b) => b[1] - a[1]);
        for (const [key, val] of taskFreqs.entries()) {
            pq.enqueue([key, val, 0]);
        }

        let cycles = 0;
        const cooldownQueue: [string, number, number][] = [];
        while (pq.size() !== 0 || cooldownQueue.length !== 0) {
            while (cooldownQueue.length !== 0 && cooldownQueue[0][2] <= cycles) {
                pq.enqueue(cooldownQueue.shift()!);
            }
            if (pq.size() !== 0 && pq.front()[2] <= cycles) {
                const [task, remaining, _] = pq.dequeue();
                if (remaining !== 1) {
                    cooldownQueue.push([task, remaining - 1, cycles + n + 1]);
                }
            }
            if (pq.size() !== 0) cycles = Math.max(cycles + 1, pq.front()[2]);
            else if (cooldownQueue.length !== 0) cycles = cooldownQueue[0][2];
            else cycles++;
        }

        return cycles;
    }
}
interface QueueNode {
    node: number;
    level: number;
    cost: number;
}

class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    findCheapestPrice(n: number, flights: number[][], src: number, dst: number, k: number): number {
        if (n === 0) return 0;
        const cheapestFlights = new Array<number>(n).fill(Infinity);
        const adjList = this.buildAdjList(n, flights);
        let head = 0;
        const queue: QueueNode[] = [{ node: src, level: 0, cost: 0 }];
        while (head < queue.length) {
            const { node, level, cost } = queue[head++];
            if (level <= k + 1) {
                cheapestFlights[node] = Math.min(cheapestFlights[node], cost);
                for (const [neighbor, costToNeighbor] of adjList.get(node)!) {
                    const newCost = cost + costToNeighbor;
                    if (newCost < cheapestFlights[neighbor])
                        queue.push({ node: neighbor, level: level + 1, cost: newCost });
                }
            }
        }

        return cheapestFlights[dst] === Infinity ? -1 : cheapestFlights[dst];
    }

    private buildAdjList(n: number, edges: number[][]): Map<number, number[][]> {
        const adjList = new Map<number, number[][]>();
        for (const [src, dest, cost] of edges) {
            if (!adjList.has(src)) adjList.set(src, []);
            adjList.get(src).push([dest, cost]);
        }

        for (let i = 0; i < n; i++) {
            if (!adjList.has(i)) adjList.set(i, []);
        }

        return adjList;
    }
}

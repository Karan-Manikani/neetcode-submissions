class Solution {
    /**
     * @param {string[][]} equations
     * @param {number[]} values
     * @param {string[][]} queries
     * @return {number[]}
     */
    calcEquation(equations: string[][], values: number[], queries: string[][]): number[] {
        const output: number[] = []
        const adjList = this.buildAdjacencyList(equations, values);
        for (const [src, dest] of queries) {
            const [found, result] = this.evaluate(src, dest, adjList);
            output.push(found ? result : -1);
        }

        return output;
    }

    private buildAdjacencyList(
        edges: string[][],
        weights: number[],
    ): Map<string, [string, number][]> {
        const adjList = new Map<string, [string, number][]>();
        for (let i = 0; i < edges.length; i++) {
            const [src, dest] = edges[i];
            const weight = weights[i];
            if (!adjList.has(src)) adjList.set(src, []);
            if (!adjList.has(dest)) adjList.set(dest, []);
            adjList.get(src).push([dest, weight]);
            adjList.get(dest).push([src, 1 / weight]);
        }

        return adjList;
    }

    private evaluate(
        src: string,
        dest: string,
        adjList: Map<string, [string, number][]>,
        visited: Set<string> = new Set<string>(),
        result: number = 1,
    ): [boolean, number] {
        if (!adjList.has(src) || !adjList.has(dest)) return [false, -1];
        if (src === dest) return [true, result];
        visited.add(src);
        for (const [neighbor, weight] of adjList.get(src)) {
            if (!visited.has(neighbor)) {
                const [found, tempRes] = this.evaluate(neighbor, dest, adjList, visited, result * weight);
                if (found) return [found, tempRes];
            }
        }

        return [false, result];
    }
}

// Input: equations = [["a","b"],["b","c"],["ab","bc"]],
// values = [4.0,1.0,3.25],
// queries = [["a","c"],["b","a"],["c","c"],["ab","a"],["d","d"]]
// Output: [4.00000,0.25000,1.00000,-1.00000,-1.00000]

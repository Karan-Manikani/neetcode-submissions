class Solution {
    /**
     * @param {number[][]} isConnected
     * @return {number}
     */
    findCircleNum(isConnected: number[][]): number {
        const numCities = isConnected.length;
        const visited: Set<number> = new Set<number>();
        let provinces = 0;
        for (let i = 0; i < numCities; i++) {
            if (!visited.has(i)) {
                this.DFS(i, isConnected, visited);
                provinces++;
            }
        }

        return provinces;
    }

    private DFS(node: number, adjMatrix: number[][], visited: Set<number>): void {
        if (visited.has(node)) return;
        visited.add(node);
        for (let i = 0; i < adjMatrix[node].length; i++) {
            const neighbor = adjMatrix[node][i];
            if (neighbor === 1 && !visited.has(i)) this.DFS(i, adjMatrix, visited);
        }
    }
}

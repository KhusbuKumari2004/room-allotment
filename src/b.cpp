#include <iostream>
#include <vector>
#include <climits>
#include <unordered_map>
#include <set>
using namespace std;

int minCycle = INT_MAX;
int maxCycle = -1;

void dfs(char start, char curr, unordered_map<char, vector<pair<char, int>>> &graph,
         set<char> &visited, int pathWeight, char parent, char origin, int depth) {
    
    if (depth > 0 && curr == origin) {
        minCycle = min(minCycle, pathWeight);
        maxCycle = max(maxCycle, pathWeight);
        return;
    }

    visited.insert(curr);

    for (int i = 0; i < graph[curr].size(); i++) {
        char neighbor = graph[curr][i].first;
        int weight = graph[curr][i].second;

        if (neighbor == parent) continue;

        if (visited.find(neighbor) == visited.end() || (neighbor == origin && depth >= 2)) {
            dfs(start, neighbor, graph, visited, pathWeight + weight, curr, origin, depth + 1);
        }
    }

    visited.erase(curr);
}

int main() {
    int N, M;
    cin >> N >> M;

    unordered_map<char, vector<pair<char, int>>> graph;

    for (int i = 0; i < M; i++) {
        char u, v;
        int w;
        cin >> u >> v >> w;
        graph[u].push_back(make_pair(v, w));
        graph[v].push_back(make_pair(u, w));  // assuming undirected
    }

    for (char node = 'a'; node < 'a' + N; node++) {
        set<char> visited;
        dfs(node, node, graph, visited, 0, '-', node, 0);
    }

    if (minCycle == INT_MAX) cout << -1 << endl;
    else cout << minCycle << endl;

    if (maxCycle == -1) cout << -1 << endl;
    else cout << maxCycle << endl;

    return 0;
}

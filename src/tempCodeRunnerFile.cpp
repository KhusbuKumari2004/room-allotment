#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int rows, cols;
int maxPawns = 0;
int minSteps = 1e9;
vector<vector<char>> board;
vector<vector<bool>> visited;

int dx[4] = {-1, -1, 1, 1};  // ↖️ ↗️ ↘️ ↙️
int dy[4] = {-1, 1, 1, -1};

void dfs(int x, int y, int endX, int endY, int pawns, int steps) {
    if (x == endX && y == endY) {
        if (pawns > maxPawns || (pawns == maxPawns && steps < minSteps)) {
            maxPawns = pawns;
            minSteps = steps;
        }
        return;
    }

    for (int dir = 0; dir < 4; dir++) {
        int newX = x + dx[dir];
        int newY = y + dy[dir];
        if (newX >= 0 && newX < rows && newY >= 0 && newY < cols &&
            !visited[newX][newY] && board[newX][newY] != 'X') {

            visited[newX][newY] = true;
            int isPawn = (board[newX][newY] == 'P') ? 1 : 0;
            dfs(newX, newY, endX, endY, pawns + isPawn, steps + 1);
            visited[newX][newY] = false;
        }
    }
}

int main() {
    cin >> rows >> cols;
    int startX, startY, endX, endY;
    cin >> startX >> startY >> endX >> endY;

    int N;
    cin >> N;
    board.assign(rows, vector<char>(cols, '.'));
    visited.assign(rows, vector<bool>(cols, false));

    for (int i = 0; i < N; ++i) {
        int x, y;
        cin >> x >> y;
        board[x][y] = 'X';
    }

    // read grid after blocked cells
    for (int i = 0; i < rows; ++i) {
        string line;
        cin >> line;
        for (int j = 0; j < cols; ++j) {
            board[i][j] = line[j];
        }
    }

    visited[startX][startY] = true;
    int isPawn = (board[startX][startY] == 'P') ? 1 : 0;
    dfs(startX, startY, endX, endY, isPawn, 0);

    cout << maxPawns << endl;
    return 0;
}

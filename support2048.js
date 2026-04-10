function getPosTop(i, j) {
  return 20 + i * 120;
}
function getPosLeft(i, j) {
  return 20 + j * 120;
}
function getNumberBackgroundColor(number) {
  switch (number) {
    case 2:
      return "#eee4da";
      break;
    case 4:
      return "#ede0c8";
      break;
    case 8:
      return "#f2b179";
      break;
    case 16:
      return "#ae3233";
      break;
    case 32:
      return "#324dca";
      break;
    case 64:
      return "#423abd";
      break;
    case 128:
      return "#253acd";
      break;
    case 256:
      return "#edcc62";
      break;
    case 512:
      return "#edc950";
      break;
    case 1024:
      return "#edc53f";
      break;
    case 2048:
      return "#edc22e";
      break;
    case 4096:
      return "#3c3a32";
      break;
    case 8192:
      return "#3c3a32";
      break;
  }

  return "black";
}
function gerNumberColor(number) {
  if (number <= 4) {
    return "#776e65";
  }
  return "white";
}

function getScore() {
  document.getElementById("score").innerHTML = score;
  updateBestScore();
}

function updateBestScore() {
  var bestScore = getBestScoreFromStorage();
  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("2048_bestScore", bestScore);
  }
  document.getElementById("bestScore").innerHTML = bestScore;
}

function getBestScoreFromStorage() {
  var bestScore = localStorage.getItem("2048_bestScore");
  if (bestScore === null) {
    return 0;
  }
  return parseInt(bestScore);
}

function initBestScore() {
  var bestScore = getBestScoreFromStorage();
  document.getElementById("bestScore").innerHTML = bestScore;
}

//在随机生产数字的时候判断16宫格中是否还有空间
function nospace(board) {
  for (var i = 0; i < 4; i++)
    for (var j = 0; j < 4; j++) {
      if (board[i][j] == 0) return false;
    }
  return true;
}

function canMoveLeft(board) {
  for (var i = 0; i < 4; i++)
    for (var j = 0; j < 4; j++)
      if (board[i][j] != 0 && j != 0)
        if (board[i][j - 1] == 0 || board[i][j - 1] == board[i][j]) return true;

  return false;
}
function canMoveRight(board) {
  for (var i = 0; i < 4; i++)
    for (var j = 0; j < 4; j++)
      if (board[i][j] != 0 && j != 3)
        if (board[i][j + 1] == 0 || board[i][j + 1] == board[i][j]) return true;

  return false;
}
function canMoveUp(board) {
  for (var i = 0; i < 4; i++)
    for (var j = 0; j < 4; j++)
      if (board[i][j] != 0 && i != 0)
        if (board[i - 1][j] == 0 || board[i - 1][j] == board[i][j]) return true;

  return false;
}
function canMoveDown(board) {
  for (var i = 0; i < 4; i++)
    for (var j = 0; j < 4; j++)
      if (board[i][j] != 0 && i != 3)
        if (board[i + 1][j] == 0 || board[i + 1][j] == board[i][j]) return true;

  return false;
}

//判断水平方向上是否有障碍物
function noBlockHorizontal(row, col1, col2, board) {
  for (var i = col1 + 1; i < col2; i++) if (board[row][i] != 0) return false;
  return true;
}

//判断竖直方向上是否有障碍物
function noBlockVertical(col, row1, row2, board) {
  for (var i = row1 + 1; i < row2; i++) if (board[i][col] != 0) return false;
  return true;
}

//最后收尾
function noMove(board) {
  if (
    canMoveUp(board) ||
    canMoveRight(board) ||
    canMoveLeft(board) ||
    canMoveDown(board)
  )
    return false;
  return true;
}

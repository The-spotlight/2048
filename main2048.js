var board = new Array();
var added = new Array();
var score = 0;
var undoBoard = null;
var undoScore = 0;
var hasUndoData = false;

$(document).ready(function() {
  initBestScore();
  newgame();
});

function newgame() {
  //初始化棋盘格
  inti();
  //在随机两个格子生产数字
  generateOneNumber();
  generateOneNumber();
}

function inti() {
  score = 0;
  document.getElementById("score").innerHTML = score;
  $("#gameOver").css("display", "none");
  for (var i = 0; i < 4; i++)
    for (var j = 0; j < 4; j++) {
      var gridCell = $("#grid-cell-" + i + "-" + j);
      gridCell.css("top", getPosTop(i, j));
      gridCell.css("left", getPosLeft(i, j));
    }

  for (var i = 0; i < 4; i++) {
    //初始化格子数组
    board[i] = new Array();
    for (var j = 0; j < 4; j++) {
      board[i][j] = 0;
    }
  }

  for (var i = 0; i < 4; i++) {
    //初始化格子数组
    added[i] = new Array();
    for (var j = 0; j < 4; j++) {
      added[i][j] = 0;
    }
  }

  updateBoardView(); //通知前端对board二位数组进行设定
}

function updateBoardView() {
  //更新数组的前端样式
  $(".number-cell").remove();
  for (var i = 0; i < 4; i++)
    for (var j = 0; j < 4; j++) {
      $("#grid-container").append(
        '<div class = "number-cell" id = "number-cell-' +
          i +
          "-" +
          j +
          '"></div>'
      );
      var theNumberCell = $("#number-cell-" + i + "-" + j);

      if (board[i][j] == 0) {
        theNumberCell.css("width", "0px");
        theNumberCell.css("height", "0px");
        theNumberCell.css("top", getPosTop(i, j) + 50);
        theNumberCell.css("left", getPosLeft(i, j) + 50);
      } else {
        theNumberCell.css("width", "100px");
        theNumberCell.css("height", "100px");
        theNumberCell.css("top", getPosTop(i, j));
        theNumberCell.css("left", getPosLeft(i, j));
        //NumberCell覆盖
        theNumberCell.css(
          "background-color",
          getNumberBackgroundColor(board[i][j]) //返回背景色
        );
        theNumberCell.css("color", gerNumberColor(board[i][j])); //返回前景色
        theNumberCell.text(board[i][j]);
      }
    }
}
function generateOneNumber() {
  //生产随机的格子
  if (nospace(board)) {
    return false;
  }
  //随机一个位置
  var randx = parseInt(Math.floor(Math.random() * 4));
  var randy = parseInt(Math.floor(Math.random() * 4));

  var times = 0;
  while (times < 50) {
    if (board[randx][randy] == 0) break;

    randx = parseInt(Math.floor(Math.random() * 4));
    randy = parseInt(Math.floor(Math.random() * 4));

    times++;
  }
  if (times == 50) {
    for (var i = 0; i < 4; i++)
      for (var j = 0; j < 4; j++)
        if (board[i][j] == 0) {
          randx = i;
          randy = j;
        }
  }

  //随机一个数字
  var randNumber = Math.random() < 0.5 ? 2 : 4;
  //在随机位置显示随机数字
  board[randx][randy] = randNumber;
  showNumberWithAnimation(randx, randy, randNumber);
  return true;
}
//事件相应事件
$(document).keydown(function(event) {
  switch (event.keyCode) {
    case 37: //left
      if (moveLeft()) {
        getScore();
        generateOneNumber(); //每次新增一个数字可能出现游戏结束
        setTimeout("isGameOver()", 400);
      }
      break;
    case 38: //Up
      if (moveUp()) {
        getScore();
        generateOneNumber(); //每次新增一个数字可能出现游戏结束
        setTimeout("isGameOver()", 400);
      }
      break;
    case 39: //Right
      if (moveRight()) {
        getScore();
        generateOneNumber(); //每次新增一个数字可能出现游戏结束
        setTimeout("isGameOver()", 400);
      }
      break;
    case 40: //Down
      if (moveDown()) {
        getScore();
        generateOneNumber(); //每次新增一个数字可能出现游戏结束
        setTimeout("isGameOver()", 400);
      }
      break;
  }
});

//触摸事件支持
var startX = 0;
var startY = 0;
var endX = 0;
var endY = 0;

$(document).on("touchstart", function(event) {
  startX = event.originalEvent.touches[0].pageX;
  startY = event.originalEvent.touches[0].pageY;
});

$(document).on("touchend", function(event) {
  endX = event.originalEvent.changedTouches[0].pageX;
  endY = event.originalEvent.changedTouches[0].pageY;

  var deltaX = endX - startX;
  var deltaY = endY - startY;

  //忽略小的滑动
  if (Math.abs(deltaX) < 10 && Math.abs(deltaY) < 10) {
    return;
  }

  //判断滑动方向
  if (Math.abs(deltaX) >= Math.abs(deltaY)) {
    //水平滑动
    if (deltaX > 0) {
      //Right
      if (moveRight()) {
        getScore();
        generateOneNumber();
        setTimeout("isGameOver()", 400);
      }
    } else {
      //Left
      if (moveLeft()) {
        getScore();
        generateOneNumber();
        setTimeout("isGameOver()", 400);
      }
    }
  } else {
    //垂直滑动
    if (deltaY > 0) {
      //Down
      if (moveDown()) {
        getScore();
        generateOneNumber();
        setTimeout("isGameOver()", 400);
      }
    } else {
      //Up
      if (moveUp()) {
        getScore();
        generateOneNumber();
        setTimeout("isGameOver()", 400);
      }
    }
  }
});

function isGameOver() {
  if (nospace(board) && noMove(board)) {
    gameOver();
  }
}

function gameOver() {
  $("#gameOver").css("display", "block");
}

function isAddedArray() {
  //将判断能否合并的数组值为0
  for (var i = 0; i < 4; i++) {
    for (var j = 0; j < 4; j++) {
      added[i][j] = 0;
    }
  }
}

function saveUndoSnapshot() {
  //保存当前棋盘状态和分数，用于撤销
  undoBoard = new Array();
  for (var i = 0; i < 4; i++) {
    undoBoard[i] = new Array();
    for (var j = 0; j < 4; j++) {
      undoBoard[i][j] = board[i][j];
    }
  }
  undoScore = score;
  hasUndoData = true;
}

function undo() {
  //撤销上一步移动
  if (!hasUndoData || undoBoard === null) {
    return false;
  }

  //恢复棋盘状态
  for (var i = 0; i < 4; i++) {
    for (var j = 0; j < 4; j++) {
      board[i][j] = undoBoard[i][j];
    }
  }

  //恢复分数
  score = undoScore;
  document.getElementById("score").innerHTML = score;

  //清除撤销数据，防止连续撤销
  hasUndoData = false;
  undoBoard = null;

  //刷新视图
  updateBoardView();

  //隐藏游戏结束提示（如果存在）
  $("#gameOver").css("display", "none");

  return true;
}

function moveLeft() {
  //更多的细节信息
  //判断格子是否能够向左移动
  if (!canMoveLeft(board)) {
    return false;
  }

  //保存快照供撤销使用
  saveUndoSnapshot();

  isAddedArray();
  //真正的moveLeft函数标准
  for (var i = 0; i < 4; i++)
    for (var j = 1; j < 4; j++) {
      //第一列数字不可向左移动
      if (board[i][j] != 0) {
        //(i, j)左侧的元素
        for (var k = 0; k < j; k++) {
          //落脚的位置是否为空 && 中间没有障碍物
          if (board[i][k] == 0 && noBlockHorizontal(i, k, j, board)) {
            //move
            showMoveAnimation(i, j, i, k);

            board[i][k] = board[i][j];
            board[i][j] = 0;

            continue;
          }
          //落脚位置的数字和本来的数字相等 && 中间没有障碍物
          else if (
            board[i][k] == board[i][j] &&
            noBlockHorizontal(i, k, j, board)
          ) {
            //move
            showMoveAnimation(i, j, i, k);
            //add
            if (added[i][k] != 0) {
              //目标落脚点是否完成过合并
              board[i][k + 1] = board[i][j];
              board[i][j] = 0;
            } else {
              board[i][k] += board[i][j];
              board[i][j] = 0;
              added[i][k] = 1;
              score += board[i][k];
            }
            continue;
          }
        }
      }
    }
  setTimeout("updateBoardView()", 200);
  return true;
}

function moveRight() {
  if (!canMoveRight(board)) return false;

  //保存快照供撤销使用
  saveUndoSnapshot();

  isAddedArray();

  for (var i = 0; i < 4; i++)
    for (var j = 2; j >= 0; j--) {
      if (board[i][j] != 0) {
        for (var k = 3; k > j; k--) {
          if (board[i][k] == 0 && noBlockHorizontal(i, j, k, board)) {
            showMoveAnimation(i, j, i, k);
            board[i][k] = board[i][j];
            board[i][j] = 0;

            continue;
          } else if (
            board[i][j] == board[i][k] &&
            noBlockHorizontal(i, j, k, board)
          ) {
            showMoveAnimation(i, j, i, k);

            if (added[i][k] != 0) {
              board[i][k - 1] = board[i][j];
              board[i][j] = 0;
            } else {
              board[i][k] += board[i][j];
              board[i][j] = 0;
              added[i][k] = 1;
              score += board[i][k];
            }
            continue;
          }
        }
      }
    }

  setTimeout("updateBoardView()", 200);
  return true;
}

function moveUp() {
  if (!canMoveUp(board)) {
    return false;
  }

  //保存快照供撤销使用
  saveUndoSnapshot();

  isAddedArray();

  for (var j = 0; j < 4; j++)
    for (var i = 1; i < 4; i++) {
      if (board[i][j] != 0) {
        for (var k = 0; k < i; k++) {
          if (board[k][j] == 0 && noBlockVertical(j, k, i, board)) {
            showMoveAnimation(i, j, k, j);
            board[k][j] = board[i][j];
            board[i][j] = 0;

            continue;
          } else if (
            board[k][j] == board[i][j] &&
            noBlockVertical(j, k, i, board)
          ) {
            showMoveAnimation(i, j, k, j);

            if (added[k][j] != 0) {
              board[k + 1][j] = board[i][j];
              board[i][j] = 0;
            } else {
              board[k][j] += board[i][j];
              board[i][j] = 0;
              added[k][j] = 1;
              score += board[k][j];
            }
            continue;
          }
        }
      }
    }

  setTimeout("updateBoardView()", 200);
  return true;
}

function moveDown() {
  if (!canMoveDown(board)) {
    return false;
  }

  //保存快照供撤销使用
  saveUndoSnapshot();

  isAddedArray();

  for (var j = 0; j < 4; j++)
    for (var i = 2; i >= 0; i--) {
      if (board[i][j] != 0) {
        for (var k = 3; k > i; k--) {
          if (board[k][j] == 0 && noBlockVertical(j, i, k, board)) {
            showMoveAnimation(i, j, k, j);

            board[k][j] = board[i][j];
            board[i][j] = 0;
            continue;
          } else if (
            board[k][j] == board[i][j] &&
            noBlockVertical(j, i, k, board)
          ) {
            showMoveAnimation(i, j, k, j);

            if (added[k][j] != 0) {
              board[k - 1][j] = board[i][j];
              board[i][j] = 0;
            } else {
              board[k][j] += board[i][j];
              board[i][j] = 0;
              added[k][j] = 1;
              score += board[k][j];
            }
            continue;
          }
        }
      }
    }

  setTimeout("updateBoardView()", 200);
  return true;
}

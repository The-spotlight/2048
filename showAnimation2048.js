
// 用于存储上一次的棋盘状态，以便检测合并
var previousBoardState = [];
// 用于记录移动的位置，以便检测合并
var movePositions = [];

function showNumberWithAnimation (i, j, randNumber){//实现随机数字的样式变动
  var numberCell = $('#number-cell-' + i + '-' + j);
  numberCell.css('background-color', getNumberBackgroundColor(randNumber));
  numberCell.css('color', gerNumberColor(randNumber));
  numberCell.text(randNumber);

  numberCell.animate({
    width: "100px",
    height: "100px",
    top: getPosTop(i, j),
    left: getPosLeft(i, j)
  }, 50);
  
  // 检查是否是合并产生的数字
  if (randNumber > 2) {
    // 检查上一次状态中该位置是否有数字
    if (previousBoardState[i] && previousBoardState[i][j] !== undefined) {
      var previousNumber = previousBoardState[i][j];
      // 如果上一次该位置有数字且不是当前数字，说明发生了合并
      if (previousNumber !== 0 && previousNumber !== randNumber) {
        // 合并获得的分数就是合并后数字的值
        showMergeAnimation(i, j, randNumber);
      }
    }
  }
  
  // 检查是否是移动后刚产生的数字（0变为非0）
  if (randNumber > 0 && (!previousBoardState[i] || previousBoardState[i][j] === 0)) {
    // 检查是否有移动到该位置的记录
    for (var k = 0; k < movePositions.length; k++) {
      if (movePositions[k].toX === i && movePositions[k].toY === j) {
        // 检查合并
        if (randNumber > 2 && movePositions[k].fromNumber * 2 === randNumber) {
          showMergeAnimation(i, j, randNumber);
        }
        break;
      }
    }
  }
  
  // 更新上一次状态
  if (!previousBoardState[i]) {
    previousBoardState[i] = [];
  }
  previousBoardState[i][j] = randNumber;
  
  // 清空移动位置记录
  movePositions = [];
}

function showMoveAnimation(fromX, fromY, toX, toY){//实现移动格子的样式变动
  var numberCell = $('#number-cell-' + fromX + '-' + fromY);
  numberCell.animate({top:getPosTop(toX, toY),
  left:getPosLeft(toX, toY)}, 200);
  
  // 记录移动的位置和数字
  if (previousBoardState[fromX] && previousBoardState[fromX][fromY] !== undefined) {
    movePositions.push({
      fromX: fromX,
      fromY: fromY,
      toX: toX,
      toY: toY,
      fromNumber: previousBoardState[fromX][fromY]
    });
  }
  
  // 更新上一次状态
  if (!previousBoardState[toX]) {
    previousBoardState[toX] = [];
  }
  previousBoardState[toX][toY] = previousBoardState[fromX] ? previousBoardState[fromX][fromY] : 0;
  if (previousBoardState[fromX]) {
    previousBoardState[fromX][fromY] = 0;
  }
}

function showMergeAnimation(i, j, score) {//实现合并加分的飘字动画
  // 创建飘字元素
  var mergeText = $('<div class="merge-text">+' + score + '</div>');
  
  // 设置初始位置和样式
  mergeText.css({
    'position': 'absolute',
    'top': getPosTop(i, j) + 'px',
    'left': getPosLeft(i, j) + 'px',
    'width': '100px',
    'height': '100px',
    'line-height': '100px',
    'text-align': 'center',
    'font-size': '30px',
    'font-weight': 'bold',
    'color': '#f65e3b',
    'z-index': '100',
    'opacity': '1',
    'pointer-events': 'none'
  });
  
  // 添加到游戏容器
  $('#grid-container').append(mergeText);
  
  // 执行飘字动画：向上飘起并淡出
  mergeText.animate({
    'top': (getPosTop(i, j) - 30) + 'px',
    'opacity': '0'
  }, 600, function() {
    // 动画结束后移除元素
    $(this).remove();
  });
}
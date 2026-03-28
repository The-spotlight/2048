// 动态添加 CSS 样式
(function() {
  var style = document.createElement('style');
  style.type = 'text/css';
  style.innerHTML = `
    .score-cell {
      width: 100px;
      height: 100px;
      line-height: 100px;
      font-family: Arial;
      font-weight: bold;
      font-size: 30px;
      color: #ff6b6b;
      text-align: center;
      position: absolute;
      z-index: 100;
      pointer-events: none;
    }
  `;
  document.head.appendChild(style);
})();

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

}

function showMoveAnimation(fromX, fromY, toX, toY){//实现移动格子的样式变动
  var numberCell = $('#number-cell-' + fromX + '-' + fromY);
  numberCell.animate({top:getPosTop(toX, toY),
  left:getPosLeft(toX, toY)}, 200);
}

function showScoreAnimation(i, j, score){//实现合并加分的飘字动画
  var scoreCell = $('<div class="score-cell"></div>');
  scoreCell.text('+' + score);
  scoreCell.css({
    'top': getPosTop(i, j) + 'px',
    'left': getPosLeft(i, j) + 'px'
  });
  $('#grid-container').append(scoreCell);

  scoreCell.animate({
    top: getPosTop(i, j) - 30 + 'px',
    opacity: 0
  }, 600, function() {
    scoreCell.remove();
  });
}

// 重写移动函数以添加动画调用
(function() {
  var originalMoveLeft = window.moveLeft;
  var originalMoveRight = window.moveRight;
  var originalMoveUp = window.moveUp;
  var originalMoveDown = window.moveDown;

  window.moveLeft = function() {
    var result = originalMoveLeft();
    if (result) {
      setTimeout(function() {
        for (var i = 0; i < 4; i++) {
          for (var j = 0; j < 4; j++) {
            if (added[i][j] === 1) {
              showScoreAnimation(i, j, board[i][j]);
            }
          }
        }
      }, 200);
    }
    return result;
  };

  window.moveRight = function() {
    var result = originalMoveRight();
    if (result) {
      setTimeout(function() {
        for (var i = 0; i < 4; i++) {
          for (var j = 0; j < 4; j++) {
            if (added[i][j] === 1) {
              showScoreAnimation(i, j, board[i][j]);
            }
          }
        }
      }, 200);
    }
    return result;
  };

  window.moveUp = function() {
    var result = originalMoveUp();
    if (result) {
      setTimeout(function() {
        for (var i = 0; i < 4; i++) {
          for (var j = 0; j < 4; j++) {
            if (added[i][j] === 1) {
              showScoreAnimation(i, j, board[i][j]);
            }
          }
        }
      }, 200);
    }
    return result;
  };

  window.moveDown = function() {
    var result = originalMoveDown();
    if (result) {
      setTimeout(function() {
        for (var i = 0; i < 4; i++) {
          for (var j = 0; j < 4; j++) {
            if (added[i][j] === 1) {
              showScoreAnimation(i, j, board[i][j]);
            }
          }
        }
      }, 200);
    }
    return result;
  };
})();

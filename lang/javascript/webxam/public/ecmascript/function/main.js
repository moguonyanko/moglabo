/**
 * @fileoverview 関数の振る舞い調査用スクリプト
 * @see
 * https://web.mit.edu/6.001/6.037/sicp.pdf
 * https://sicp.iijlab.net/fulltext/
 */

/**
 * 値の近似を判定するのに使う許容範囲
 */
const TOLERANCE = 0.00001

/**
 * xとyが十分に近い値かどうかを調べる。
 * @param {Number} x
 * @param {Number} y 
 * @returns 
 */
const closeEnough = (x, y) => {
  return Math.abs(x - y) < TOLERANCE
}

/**
 * 不動点を求める。
 * @param {Function} func 不動点が得られるまで呼び続ける関数
 * @param {Number} firstGuess 最初の予測値
 * @returns 
 */
const fixedPoint = (func, firstGuess) => {
  const tryFunc = guess => {
    const next = func(guess)
    if (closeEnough(guess, next)) {
      return next
    } else {
      return tryFunc(next)
    }
  }
  return tryFunc(firstGuess)
}

/**
 * ある数とある数に対してfuncを適用した時の平均値を返す。
 * @param {Function} func 
 * @returns 
 */
const averageDamp = func => {
  return x => {
    return (x + func(x)) / 2
  }
}

/**
 * xの平方根を求める。
 * @param {Number} x 
 * @returns 
 */
const mySqrt = x => {
  const func = averageDamp(y => x / y)
  return fixedPoint(func, 1.0)
}

/**
 * xの立方根を求める。
 * @param {Number} x 
 * @returns 
 */
const myCube = x => {
  const func = averageDamp(y => x / y ** 2)
  return fixedPoint(func, 1.0)
}

// DOM

const clickListeners = {
  onSqrt: () => {
    const source = document.getElementById('source').value
    const result = mySqrt(parseInt(source))
    const output = document.querySelector('.fixed-point.example .output')
    output.value = result
  },
  onCube: () => {
    const source = document.getElementById('source').value
    const result = myCube(parseInt(source))
    const output = document.querySelector('.fixed-point.example .output')
    output.value = result
  }
}

const init = () => {
  const main = document.querySelector('main')
  main.addEventListener('click', event => {
    const { eventListener } = event.target.dataset
    try {
      if (typeof clickListeners[eventListener] === 'function') {
        event.target.setAttribute('disabled', 'disabled')
        clickListeners[eventListener]()
      }
    } finally {
      event.target.removeAttribute('disabled')
    }
  })
}

init()

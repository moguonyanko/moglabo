/**
 * @fileoverview 関数の振る舞い調査用スクリプト
 * 参考書籍:
 * https://web.mit.edu/6.001/6.037/sicp.pdf
 * https://sicp.iijlab.net/fulltext/
 */

const TOLERANCE = 0.00001

const closeEnough = (x, y) => {
  return Math.abs(x - y) < TOLERANCE
}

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

const mySqrt = x => {
  const func = y => {
    return (y + (x / y)) / 2
  }
  return fixedPoint(func, 1.0)
}

// DOM

const clickListeners = {
  onSqrt: () => {
    const source = document.getElementById('sqrtSource').value
    const result = mySqrt(parseInt(source))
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

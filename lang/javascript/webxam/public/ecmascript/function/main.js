/**
 * @fileoverview 関数の振る舞いを調べて結果をページに表示するためのスクリプト
 */

import {
  mySqrtByAverage,
  myCubeByAverage,
  mySqrtByAverageWithFixedOfTransform
} from './average.js'

import {
  derivative,
  newtonMethod,
  mySqrtByNewtonWithFixedOfTransform
} from './newton.js'

const displayFixedPointCalcResult = fixedPointFunc => {
  const source = document.getElementById('fixed-point-source').value
  const result = fixedPointFunc(parseInt(source))
  const output = document.querySelector('.fixed-point.example .output')
  output.value = result
}

const clickListeners = {
  onSqrtByAverage: () => {
    displayFixedPointCalcResult(mySqrtByAverage)
  },
  onCubeByAverage: () => {
    displayFixedPointCalcResult(myCubeByAverage)
  },
  onDeriv: () => {
    // x^3を計算する動作確認用の関数
    const cube = x => x * x * x
    displayFixedPointCalcResult(derivative(cube))
  },
  onSqrtByNewton: () => {
    const func = x => {
      const lambda = y => y ** 2 - x
      return newtonMethod(lambda, 1.0)
    }
    displayFixedPointCalcResult(func)
  },
  onSqrtByAverageWithFixedPointOfTransform: () => {
    displayFixedPointCalcResult(mySqrtByAverageWithFixedOfTransform)
  },
  onSqrtByNewtonWithFixedPointOfTransform: () => {
    displayFixedPointCalcResult(mySqrtByNewtonWithFixedOfTransform)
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

/**
 * @fileoverview 不動点探索を行うスクリプト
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
const closeEnough = (x, y) => Math.abs(x - y) < TOLERANCE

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
const averageDamp = func => x => (x + func(x)) / 2

/**
 * 平均緩和法でxの平方根を求める。
 * @param {Number} x 
 * @returns 
 */
const mySqrtByAverage = x => fixedPoint(averageDamp(y => x / y), 1.0)

/**
 * 平均緩和法でxの立方根を求める。
 * @param {Number} x 
 * @returns 
 */
const myCubeByAverage = x => fixedPoint(averageDamp(y => x / y ** 2), 1.0)

const DX = 0.00001

/**
 * 微分の計算
 * @param {Function} func 
 * @returns 
 */
const derivative = func => x => (func(x + DX) - func(x)) / DX

/**
 * Newton法の計算
 * @param {Function} func 
 * @returns 
 */
const newtonTransform = func => x => x - (func(x) / derivative(func)(x))

/**
 * Newton法で不動点探索を行う。
 * @param {Function} func 
 * @param {Number} guess 
 * @returns 
 */
const newtonMethod = (func, guess) => fixedPoint(newtonTransform(func), guess)

/**
 * 不動点探索の抽象化
 * @param {Function} func 
 * @param {Function} transform 
 * @param {Number} guess 
 * @returns 
 */
const fixedPointOfTransform = (func, transform, guess) => fixedPoint(transform(func), guess)

/**
 * 平均緩和法と不動点探索の抽象化を用いた平方根計算
 * @param {Number} x 
 * @returns 
 */
const mySqrtByAverageWithFixedOfTransform= x => {
  const func = y => x / y
  return fixedPointOfTransform(func, averageDamp, 1.0)
}

/**
 * Newton法と不動点探索の抽象化を用いた平方根計算
 * @param {Number} x 
 * @returns 
 */
const mySqrtByNewtonWithFixedOfTransform = x => {
  const func = y => y ** 2 - x
  return fixedPointOfTransform(func, newtonTransform, 1.0)
}

export {
  mySqrtByAverage,
  myCubeByAverage,
  derivative,
  newtonMethod,
  mySqrtByAverageWithFixedOfTransform,
  mySqrtByNewtonWithFixedOfTransform
}

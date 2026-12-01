/**
 * @fileoverview 不動点探索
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
 * 一般化された不動点探索
 * @param {Function} func 不動点を得るまでに繰り返し呼び出される関数
 * @param {Function} transform 不動点探索関数。このサンプルでは平均緩和法やNewton法を計算する関数が渡される。
 * @param {Number} guess 予測値
 * @returns 
 */
const fixedPointOfTransform = (func, transform, guess) => fixedPoint(transform(func), guess)

export {
  fixedPoint, 
  fixedPointOfTransform
}

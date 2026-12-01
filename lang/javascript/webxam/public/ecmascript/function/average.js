/**
 * @fileoverview 平均緩和法
 * @see
 * https://web.mit.edu/6.001/6.037/sicp.pdf
 * https://sicp.iijlab.net/fulltext/
 */

import { fixedPoint, fixedPointOfTransform } from './fixedpoint.js'

/**
 * ある数とある数に対してfuncを適用した結果の平均値を返す関数を生成する。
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

/**
 * 平均緩和法と不動点探索の抽象表現を用いた平方根計算
 * @param {Number} x 
 * @returns 
 */
const mySqrtByAverageWithFixedOfTransform =
  x => fixedPointOfTransform(y => x / y, averageDamp, 1.0)

export {
  mySqrtByAverage,
  myCubeByAverage,
  mySqrtByAverageWithFixedOfTransform
}
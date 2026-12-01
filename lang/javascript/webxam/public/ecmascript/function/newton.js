/**
 * @fileoverview Newton法
 * @see
 * https://web.mit.edu/6.001/6.037/sicp.pdf
 * https://sicp.iijlab.net/fulltext/
 */

import { fixedPoint, fixedPointOfTransform } from './fixedpoint.js'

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
 * Newton法と不動点探索の抽象表現を用いた平方根計算
 * @param {Number} x 
 * @returns 
 */
const mySqrtByNewtonWithFixedOfTransform =
  x => fixedPointOfTransform(y => y ** 2 - x, newtonTransform, 1.0)

export {
  derivative,
  newtonMethod,
  mySqrtByNewtonWithFixedOfTransform
}

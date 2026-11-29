const imageTumbling = [
  { transform: 'rotate(0) scale(1)' },
  { transform: 'rotate(360deg) scale(0)' }
]

const imageTiming = {
  duration: 500,
  // iterationsで指定した回数のアニメーションが完了しないとfinishイベントが発火しない。
  // iterations: Infinity,
  iterations: 1,
  fill: 'forwards'
}

const doAnimation = element => {
  return new Promise((resolve, reject) => {
    element.animate(imageTumbling, imageTiming)
    resolve()
  })
}

const image1 = document.querySelector("#image1")
const image2 = document.querySelector("#image2")
const image3 = document.querySelector("#image3")

/**
 * 全ての画像が同時にアニメーションされる。
 */
const allDoAnimation = () => {
  image1.animate(imageTumbling, imageTiming)
  image2.animate(imageTumbling, imageTiming)
  image3.animate(imageTumbling, imageTiming)
}

const chainAnimation = element => {
  if (!element) {
    return Promise.reject('Invalid image')
  }
  // finishedプロパティにはアニメーション終了後にPromiseが設定される。
  return element.animate(imageTumbling, imageTiming).finished

  // finishイベントを使う場合
  // return new Promise((resolve, reject) => {
  //   if (!element) {
  //     reject('Invalid image')
  //   }
  //   element.animate(imageTumbling, imageTiming).addEventListener('finish', () => {
  //     resolve()
  //   })
  // })
}

const sequencialDoAnimation = async repeatCount => {
  // コールバックの連鎖
  // const animation1 = image1.animate(imageTumbling, imageTiming)
  // animation1.addEventListener('finish', () => {
  //   const animation2 = image2.animate(imageTumbling, imageTiming)
  //   animation2.addEventListener('finish', () => {
  //     const animation3 = image3.animate(imageTumbling, imageTiming)
  //   })
  // })

  // Promiseの連鎖
  // chainAnimation(image1)
  //   .then(() => chainAnimation(image2))
  //   .then(() => chainAnimation(image3))
  //   .catch(err => alert(err.meassge))
  
  // async/await
  try {
    for (let count = 0; count < repeatCount; count++) {
      await chainAnimation(image1)
      await chainAnimation(image2)
      await chainAnimation(image3)
    }
  } catch (err) {
    alert(err.message)
  }
}

// allDoAnimation()

await sequencialDoAnimation(5)

// setIntervalを使うと2回目以降の開始が遅くなる。
// setInterval(sequencialDoAnimation, 1500)

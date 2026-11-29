const aliceTumbling = [
  { transform: 'rotate(0) scale(1)' },
  { transform: 'rotate(360deg) scale(0)' }
]

const aliceTiming = {
  duration: 700,
  // Infinityにするとfinishイベントが発火しない。
  // iterations: Infinity,
  iterations: 1,
  fill: 'forwards'
}

const doAnimation = element => {
  return new Promise((resolve, reject) => {
    element.animate(aliceTumbling, aliceTiming)
    resolve()
  })
}

const alice1 = document.querySelector("#image1")
const alice2 = document.querySelector("#image2")
const alice3 = document.querySelector("#image3")

const allDoAnimation = () => {
  alice1.animate(aliceTumbling, aliceTiming)
  alice2.animate(aliceTumbling, aliceTiming)
  alice3.animate(aliceTumbling, aliceTiming)
}

const chainAnimation = (animation, func) => {
  return new Promise((resolve, reject) => {

  animation.addEventListener('finish', () => {

  })
    
  })   
}

const sequencialDoAnimation = () => {
  const animation1 = alice1.animate(aliceTumbling, aliceTiming)
  animation1.addEventListener('finish', () => {
    const animation2 = alice2.animate(aliceTumbling, aliceTiming)
    animation2.addEventListener('finish', () => {
      const animation3 = alice3.animate(aliceTumbling, aliceTiming)

    })
  })
}

// allDoAnimation()

sequencialDoAnimation()

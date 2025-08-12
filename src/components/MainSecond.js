import React from 'react'
import img1 from '../Image/secons.png'
import img3 from '../Image/third.png'
import img4 from '../Image/fourth.png'
import img5 from '../Image/fifth.png'


const MainSecond = () => {
  return (
    <div class="grid grid-cols-4 mt-10 gap-6">
      <img class="rounded-lg" src={img1}></img>
      <img class="rounded-lg" src={img3}></img>
      <img class="rounded-lg" src={img4}></img>
      <img class="rounded-lg" src={img5}></img>
    </div>
  )
}

export default MainSecond;
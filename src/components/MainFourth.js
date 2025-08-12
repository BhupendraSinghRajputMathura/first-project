import React from 'react'
import img6 from '../Image/six.png'
import img7 from '../Image/six1.png'
import img8 from '../Image/siix3.png'

const MainFourth = () => {
  return (
   <>
    <div class="flex justify-between items-center bg-gray-100 p-10">
      <p class="text-4xl">shop by category</p>
      <p class="text-3xl rounded-lg border-gray-950">shop now</p>
    </div>
    <div class="grid grid-cols-3 mt-10 gap-6">
        <div class="p-6 hover:bg-sky-300 rounded-lg text-center bg-slate-200">
            <img class="rounded-lg " src={img6}></img>
            <button class="text-4xl font-bold ">face</button>
        </div>
        <div class="p-6 hover:bg-orange-400 rounded-lg text-center  bg-slate-200">
            <img class="rounded-lg" src={img7}></img>
            <button class="text-4xl font-bold ">body</button>
        </div>
        <div class="p-6 hover:bg-teal-400 rounded-lg text-center  bg-slate-200">
            <img class="rounded-lg" src={img8}></img>
            <button class="text-4xl font-bold outline rounded-md pb-3 px-9 m-3">hair</button>
        </div>
    </div>
    <div class="mt-20 bg-blue-300 rounded-xl pb-20">
        <div class="text-6xl font-bold text-green-950 text-center p-20">our story</div>
        <div class="text-6xl font-semibold text-green-950 text-center">born from a passion for beauty rituals, we <br></br> celebrate individuality and bring radiant <br></br> confidence to everyone</div>
    </div>
   </>
  )
}

export default MainFourth

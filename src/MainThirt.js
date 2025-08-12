import React from 'react'
import img6 from './Image/banner.png'
import { TbFlower } from 'react-icons/tb'

const MainThirt = () => {
  return (
    <>
    <div >
      <img class="pt-10 rounded-t-lg" src={img6}></img>
      <marquee direction="left"  behavior="scroll" scrollamount="10" class="bg-yellow-100 ">
        <div class="flex justify-center items-center gap-4 p-4 font-bold text-xl">
            <TbFlower />
            <p>free shipping on orders over $50</p>
            <TbFlower />
            <p>free shipping on orders over $50</p>
            <TbFlower />
            <p>free shipping on orders over $50</p>
            <TbFlower />
            <p>free shipping on orders over $50</p>
            <TbFlower />
            <p>free shipping on orders over $50</p>
            <TbFlower />
            <p>free shipping on orders over $50</p>
            <TbFlower />
        </div>
      </marquee>
    </div>
    </>
  )
}

export default MainThirt

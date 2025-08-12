import React from 'react'
import { FaSearch } from 'react-icons/fa';
import { FaRegHeart } from 'react-icons/fa6';
import { TbFlower } from 'react-icons/tb';

const Navbar = () => {
  return (
    <>
        <div CLASS="flex justify-between items-center  bg-pink-100 text-black-800 rounded-full text-3xl">
            <div class="flex">
               <div class="p-2 ">
                 <TbFlower />
               </div>
                <p>onsko</p>
                <div class="flex list-none gap-4">
                    <li><a>home</a></li>
                    <li><a>shop</a></li>
                    <li><a>about</a></li>
                    <li><a>blog</a></li>
                </div>
            </div>
            <div class="flex list-none gap-2">
                <li><a>log in</a></li>
                <li class="p-2"><a><FaRegHeart ></FaRegHeart></a></li>
                <li class="rounded-full"><a>0</a></li>
                <li><a>Search</a></li>
                <li class="p-2"><a><FaSearch/></a></li>
            </div>
        </div>
    </>
  )
}

export default Navbar;

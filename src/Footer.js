import React from 'react'
import { TbBrandFacebook, TbBrandInstagram, TbBrandYoutube, TbFlower } from 'react-icons/tb'

const Footer = () => {
  return (
    <>
        <div class="bg-green-900 grid grid-flow-col text-white justify-between mt-10">
      <div class="flex justify-between w-full">
        <div class="p-8">
            <p class="text-xl font-bold">shop</p>
            <p>home</p>
            <p>about</p>
            <p>shop</p>
            <p>block</p>
        </div>
        <div class="p-8">
            <p class="text-xl font-bold">policy</p>

            <p>terms & conditions <br></br>
            
            privacy policy <br></br>
            
            refund policy<br></br>
            
            shipping policy<br></br>
            
            accessibility statement</p>
        </div>
        <div class="p-8">
            <p class="text-xl font-bold">contact</p>
            <p>500 terry francine street <br></br>
            san francisco, ca 94158 <br></br>
            info@mysite.com <br></br>
            123-456-7890</p>
        </div>
      </div>
      <div class="m-8 p-0">
        <p class="text-4xl font-semibold">subscribe to our newsletter</p>
        <p class="text-xl">be the first to know about our hottest discounts</p>
        <label>Email*</label> <br></br>
        <input type="email" placeholder="Enter your email" class="px-60 p-4 rounded-lg" /> <br></br>
        <p>Enter an email address like example@mysite.com</p>
        <input type="checkbox" class="" />
        <span class="p-2 font-semibold">Yes, subscribe me to your newsletter.*</span>
        <button class="bg-blue-500 text-white px-20 p-4 m-2 rounded-lg">subscribe</button>    
      </div>
    </div>
    <div class="bg-green-900 text-white flex justify-between items-center p-8">
      <div class="flex text-8xl font-bold ">
          <div class="p-2 animate-spin">
            <TbFlower />
          </div>
          <p>onsko</p>
      </div>
      <div>
        <div class="flex gap-4 text-3xl p-3 justify-end place-items-end">
          <TbBrandInstagram />
          <TbBrandFacebook />
          <TbBrandYoutube />
        </div>
        <div>
          <p>© 2035 by onsko. Made with Wix Studio</p>
        </div>
      </div>
    </div>
    </>
  )
}

export default Footer

import './App.css'

import headerstorage from './imgs/headerstorage.png'
import headerimg from './imgs/headerimg.png'

import headerstorage2 from "./imgs/headerstorage2.png"
import headerkey from "./imgs/headerkey.png"
import headerbase from "./imgs/headerbase.png"
import headerfast from "./imgs/headerfast.png"
import headercheck from "./imgs/headercheck.png"
import headercross from "./imgs/headercross.png"


export default function Header() {
  return (
    <>
      <header class='w-[100%] h-[fit] text-white text-[18px]'>
        <div class='w-[100%] h-[1px] bg-white'></div>
        <div class='w-[70%] h-[fit] ml-[15%] mr-[15%] pt-[10vh] pb-[5vh]'>
          <div class='w-[100%] h-[700px] md:flex mt-[3vh] gap-x-[20%]'>
            <div class='w-[40%] h-[fit]'>
              <div class='w-[100%] h-[fit] md:flex items-center gap-x-[20px] pb-[40px]'>
                <div class='w-[50px] h-[50px] md:flex items-center justify-center rounded-lg bg-white'><img src={headerstorage} alt="" class='w-[25px] h-[22px]' /></div><p>Storage</p>
              </div>
              <h1 class='w-[600px] text-[48px] font-semibold text-white pb-[40px]'>Store and serve <br /> any type of digital content</h1>
              <p class='w-[492px] h-[fit] pb-[40px]'>An open source Object store service with unlimited scalability, for any file type.</p>
              <p class='w-[532px] h-[fit]'>With custom policies and permissions that are familiar and easy to implement.</p>
              <button class='w-[173px] h-[48px] md:flex justify-center items-center m-auto bg-regal-green text-white rounded-lg font-roboto mt-[9vh]'>Start a project</button>
            </div>
            <img src={headerimg} alt="" class='w-[560px] h-[431px]' />
          </div>

          <div class='w-[100%] h-[fit] md:flex'>
            <div>
              <div class='w-[100%] h-[fit] md:flex items-center ml-[18.5vh] gap-x-[15px]'>
                <div class='w-[50px] h-[50px] md:flex items-center justify-center rounded-lg bg-white'><img src={headerstorage2} alt="" class='w-[20px] h-[17px]' /></div>
                <img src={headercross} alt="" class='w-[30px] h-[30px]' />
                <div class='w-[50px] h-[50px] md:flex items-center justify-center rounded-lg bg-white'><img src={headerkey} alt="" class='w-[20px] h-[17px]' /></div>
                <img src={headercross} alt="" class='w-[30px] h-[30px]' />
                <div class='w-[50px] h-[50px] md:flex items-center justify-center rounded-lg bg-white'><img src={headerbase} alt="" class='w-[20px] h-[17px]' /></div>
              </div>
              <div class='w-[100%] md:flex-column items-center ml-[18.5vh]'>
                <p class="mt-[3vh] mb-[3vh]">Interoperable</p>
                <p class='w-[255px]'>Integrates well with the rest of Supabase ecosystem, including Auth and Postgres.</p>
              </div>
            </div>
            <div>
              <div class='w-[100%] h-[fit] md:flex items-center ml-[18.5vh] gap-x-[15px]'>
                <div class='w-[50px] h-[50px] md:flex items-center justify-center rounded-lg bg-none'><img src={headerfast} alt="" class='w-[30px] h-[27px]' /></div>
              </div>
              <div class='w-[100%] md:flex-column items-center ml-[18.5vh]'>
                <p class="mt-[3vh] mb-[3vh]">Lightning fast</p>
                <p class='w-[255px]'>Thin API server layer that leverages Postgres' permissions and performance.</p>
              </div>
            </div>
            <div>
              <div class='w-[100%] h-[fit] md:flex items-center ml-[18.5vh] gap-x-[15px]'>
                <div class='w-[50px] h-[50px] md:flex items-center justify-center rounded-lg bg-none'><img src={headercheck} alt="" class='w-[30px] h-[27px]' /></div>
              </div>
              <div class='w-[100%] md:flex-column items-center ml-[18.5vh]'>
                <p class="mt-[3vh] mb-[3vh]">Dependable</p>
                <p class='w-[255px]'>Enterprise-level scalability and durability.</p>
              </div>
            </div>
          </div>
        </div>
        <div class='w-[100%] h-[1px] bg-white'></div>
      </header>
    </>
  )
}
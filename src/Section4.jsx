import "./App.css"

import sec4explore from "./imgs/sec4explore.png"
import sec4genimg from "./imgs/sec4genimg.png"

export default function Secton4(){
    return(
        <>
        <section class='w-[100%] h-[700px] text-white'>
            <div class='w-[70%] h-[fit] ml-[15%] mr-[15%] pt-[10vh] pb-[5vh]'>
                <div class='w-[100%] h-[fit] md:flex ml-[18.5vh] gap-x-[60px]'>
                    <div class='w-[84%]'>
                        <h3 class='w-[350px] text-[36px] mb-[3vh]'>Integrates natively with Supabase Auth</h3>
                        <p class='mb-[6vh]'>Using Postgres Row Level Security to create Object access rules.</p>
                        <p class='w-[490px] mb-[3vh]'>Storage Authorization is built around Postgres so that you can use any combination of SQL, Postgres functions, and even your own metadata to write policies.</p>
                        <button class='w-[225px] h-[40px] md:flex items-center rounded-sm justify-center bg-regal-gray gap-x-[10px] p-[10px]'><img src={sec4explore} alt="" />Expore documentation</button>
                    </div>
                    <div  class='w-[100%]'>
                        <img src={sec4genimg} alt="" />
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}
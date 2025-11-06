import "./App.css"

import sec2genimg from "./imgs/sec2genimg.png"
import sec2supabase from "./imgs/sec2supabase.png"
import sec2git from "./imgs/sec2git.png"
import sec2triangle from "./imgs/sec2triangle.png"


export default function Section2() {
    return (
        <>
            <section class='w-[100%] h-[fit] text-white'>
                <div class='w-[70%] h-[fit] ml-[15%] mr-[15%] pt-[10vh] pb-[5vh]'>
                    <div class='w-[100%] h-[300px] ml-[18.5vh]'>
                        <h2 class='w-[fit] h-[fit] mb-[2vh] text-[48px]'>Sleek dashboard for managing your media</h2>
                        <p class='w-[fit] h-[fit] mb-[2vh]'>A complete Object Explorer so that any of your team can use.</p>
                        <p class='w-[fit] h-[fit]'>Drag and drop uploading, moving objects, and multiple object selection. As easy as working on your desktop.</p>
                    </div>

                    <div class='w-[100%] h-[fit] md:flex'>
                        <div class='w-[100%] h-[400px] ml-[18.5vh]'>
                            <img src={sec2genimg} alt="" />
                        </div>
                        <div class='w-[40%] h-[fit]'>
                            <p class='mb-[2vh]'>File previews</p>
                            <p class='mb-[4vh] text-[13px]'>Preview any media type, including video and audio.</p>
                            <p class='mb-[2vh]'>Check out our example app</p>

                            <div class='w-[373px] h-[170px] bg-regal-blgray p-[20px]'>
                                <p class='text-[16px] mb-[1vh]'>Profile management example</p>
                                <p class='text-[13px] mb-[2vh]'>Update a user account with public profile information, including uploading a profile image.</p>
                                <div class='md:flex items-center gap-x-[7px]'>
                                    <p class='text-[16px] mr-[10px]'>Created by:</p>
                                    <img src={sec2supabase} alt="" />
                                    <p class='text-[16px]'>supabase</p>
                                </div>
                            </div>
                            <div class='md:flex gap-x-[10px] mt-[2vh] ml-[3vh]'>
                                <p>nextjs-ts-user-management</p>
                                <img src={sec2git} alt="" />
                            </div>
                            <button class='w-[92px] h-[32px] bg-regal-blue rounded-sm md:flex items-center justify-center gap-x-[10px] mt-[1vh] ml-[3vh]'><img src={sec2triangle} alt="" />Deploy</button>
                            <div class='w-[100%] h-[2px] bg-regal-gray mt-[2vh]'></div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
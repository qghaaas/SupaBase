import "./App.css"

import logofooter from "./imgs/logonav.png"
import twitter from "./imgs/twitter.png"
import github from "./imgs/github.png"
import footerbottom from "./imgs/footerbottom.png"

export default function Footer() {
    return (
        <>
            <footer class='w-[100%] h-[fit] pl-[10vh] text-white'>
                <div class='w-[70%] h-[fit] ml-[15%] mr-[15%] pt-[10vh] pb-[5vh]'>
                    <div class='md:flex'>
                        <div class='w-[60%]'>
                            <img src={logofooter} alt="" class='mb-[4vh]' />
                            <div class='md:flex items-center gap-x-[30px]'>
                                <img src={twitter} alt="" />
                                <img src={github} alt="" />
                            </div>
                        </div>
                        <div class='w-[60%] md:flex gap-x-[10vh] mb-[10vh]'>
                            <ul class='w-[160px]'>
                                <li class='mb-[10px] text-regal-footertext'>Product</li>
                                <li class='mb-[10px]'>Database</li>
                                <li class='mb-[10px]'>Authentication</li>
                                <li class='mb-[10px]'>Storage</li>
                                <li class='mb-[10px]'>Functions</li>
                                <li class='mb-[10px]'>Coming soon</li>
                                <li class='mb-[10px]'>Pricing</li>
                            </ul>
                            <ul class='w-[160px]'>
                                <li class='mb-[10px] text-regal-footertext'>Resources</li>
                                <li class='mb-[10px]'>Support</li>
                                <li class='mb-[10px]'>Case Studies</li>
                                <li class='mb-[10px]'>System Status</li>
                                <li class='mb-[10px]'>Terms of service</li>
                            </ul>
                            <ul class='w-[160px]'>
                                <li class='mb-[10px] text-regal-footertext'>Developers</li>
                                <li class='mb-[10px]'>Documentation</li>
                                <li class='mb-[10px]'>API Reference</li>
                                <li class='mb-[10px]'>Guides</li>
                            </ul>
                            <ul class='w-[160px]'>
                                <li class='mb-[10px] text-regal-footertext'>Company</li>
                                <li class='mb-[10px]'>Blog</li>
                                <li class='mb-[10px]'>Open Source</li>
                                <li class='mb-[10px]'>Humans.txt</li>
                                <li class='mb-[10px]'>Lawyers.txt</li>
                            </ul>
                        </div>
                    </div>
                    <div class='w-[100%] h-[2px] bg-regal-gray mt-[2vh]'></div>
                    <div class='w-[100%] h-[fit] md:flex justify-between mt-[5vh]'>
                        <p class='text-regal-footertext'>© Supabase Inc</p>
                        <img src={footerbottom} alt="" />
                    </div>
                </div>
            </footer>
        </>
    )
}
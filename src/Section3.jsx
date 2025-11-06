import "./App.css"

import sec3integration from "./imgs/sec3integration.png"
import sec3transformation from "./imgs/sec3transformation.png"
import sec3genimg from "./imgs/sec3genimg.png"

export default function Section3() {
    return (
        <>
            <section class='w-[100%] h-[700px] text-white'>
                <div class='w-[70%] h-[fit] ml-[15%] mr-[15%] pt-[10vh] pb-[5vh]'>
                    <div class='w-[100%] h-[fit] md:flex ml-[18.5vh] gap-x-[60px]'>
                        <div class='w-[49%]'>
                            <h3 class='w-[578px] h-[fit] mb-[2vh] text-[48px]'>Simple and convenient APIs</h3>
                            <p class='w-[438px] mb-[2vh]'>Built from the ground-up for interoperable authentication.</p>
                            <p class='w-[438px] mb-[10vh]'>Fast and easy to implement using our powerful library clients. Asset optimization and image transformation coming soon!</p>

                            <div class='w-[100%] h-[fit] md:flex gap-x-[15vh]'>

                                <div class='w-[192px] h-[189px]'>
                                    <img src={sec3integration} alt="" class='mb-[2vh]' />
                                    <p class='mb-[2vh]'>CDN integration</p>
                                    <p class='mb-[2vh]'>Serve from the edge to reduce latency.</p>
                                    <button class='w-[120px] h-[25px] bg-cyan-950 rounded-xl md:flex items-center justify-center text-regal-bluetext'>Coming soon</button>
                                </div>

                                <div class='w-[192px] h-[189px]'>
                                    <img src={sec3transformation} alt="" class='mb-[2vh]' />
                                    <p class='mb-[2vh]'>Auto transformation & optimisation</p>
                                    <p class='mb-[2vh]'>Resize and compress your media before you serve it.</p>
                                    <button class='w-[120px] h-[25px] bg-cyan-950 rounded-xl md:flex items-center justify-center text-regal-bluetext'>Coming soon</button>
                                </div>

                            </div>
                        </div>
                        <div class='w-[100%]'>
                            <img src={sec3genimg} alt="" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
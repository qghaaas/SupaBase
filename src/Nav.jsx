import './App.css'
import logonav from "./imgs/logonav.png"
import arrownav from "./imgs/arrownav.png"


export default function Nav() {
    return (
        <>
            <nav class='w-[100%] h-[fit] md:flex items-center justify-evenly p-[20px]'>
                <div class='w-[80%] h-[100px] ml-[10%] mr-[10%]'>
                    <div class='md:flex items-center justify-evenly w-[100%] h-[fit] gap-x-[30px]'>
                        <img src={logonav} alt="" />
                        <ul class=' w-[50%] h-[fit] md:flex text-white items-center gap-x-[30px]'>
                            <li class='w-[60px] h-[20px] md:flex items-center gap-x-[7px]'>Product <img src={arrownav} alt="" /></li>
                            <li class='md:flex items-center gap-x-[7px]'>Developers <img src={arrownav} alt="" /></li>
                            <li class=''>Beta</li>
                            <li class=''>Pricing</li>
                        </ul>

                        <div class='md:flex'>
                            <button class='w-[168px] h-[40px] br-[4px] md:flex justify-center items-center p-[10px] bg-regal-green text-white rounded-lg font-roboto'>Start your project</button>
                            <button class='text-white w-[100px] h-[40px] md:flex justify-center items-center p-[10px] font-roboto'>Sign in</button>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}
import avatarImg from '../assets/img/avatar.jpg'
const Beauty = () => {
    return (
        <section data-aos='fade up' data-aos-delay='300' id='Beauty' className="px-[15px] md:px-[114px] lg:px-[136px] xl:px-[120px] xl:flex xl:my-[72px]">
            <div>
                <button className="text-[16px] font-semibold text-[#5A67D8] py-[5px] px-5 bg-[#5A67D80D] rounded-2xl">Beauty</button>
                <h1 className="text-[45px] font-bold text-[#2D3748] my-6 text-base/relaxed pr-10">Create an Art that shows the beauty in everyone's ideas of flaws.</h1>
                <p className="text-[18px] text-[#718096] leading-loose">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veniam excepturi repellat officia sed commodi minima, beatae, sint voluptatibus, porro sit consequuntur quisquam qui accusamus delectus reiciendis? Eos voluptatibus nemo adipisci.</p>
            </div>
            <div className='object-cover rounded-2xl overflow-hidden mt-6 xl:mt-0 xl:ml-[30px]'>
                <img src={avatarImg} alt="Beauty lips stick" className='w-full h-full' />
            </div>

        </section>
    )
}
export default Beauty
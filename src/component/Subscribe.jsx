
const Subscribe = () => {
    return (
        <section className="py-24 px-[15px] md:px-[114px] lg:px-[136px] xl:px-[120px]">
            <div className="px-[30px] lg:px-[67px] xl:px-[186px] py-[60px] lg:py-24 bg-[#FFFFFF] rounded-3xl text-center">
                <h2 className="text-[26px] font-bold text-[#2D3748] mb-2">Subscribe to our newsletter!</h2>
                <p className="text-[18px] text-[#718096]/80 mb-12">We'll send you the best of our blog just once a month. We promise.</p>
                <form action="" className="grid grid-cols-1 md:grid-cols-3">
                    <input type="text" placeholder="Email Address" className="w-full md:col-span-2 bg-[#F4F4F4] text-[17px] px-5 py-[15px] rounded-2xl mb-[5px]" />
                    <button className="w-full md:col-span-1 bg-[#5A67D8] text-[17px] text-[#FFFFFF] font-semibold py-4 rounded-2xl">Subscribe</button>
                </form>
            </div>
        </section>
    )
}

export default Subscribe
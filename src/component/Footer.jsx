import { FaLayerGroup } from "react-icons/fa";

const Footer = () => {
    const useFullLink = [
        'food blogs', 'Advertise with us', 'Our Authors', 'Get in touch'
    ]
    const categories = [
        'Beauty', 'Fashion and Style', 'Food and Wellness', 'Lifestyle'
    ]
    const social = [
        'Facebook', 'Twitter', 'Linkedin', 'Dribbble'
    ]
    return (
        <footer className="py-24 px-[15px] md:px-[114px] lg:px-[136px] xl:px-[120px] bg-[#FFFFFF] grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-[30px] md:gap-10 xl:gap-[30px]">
            <div className="md:space-x-3 col-span-2 md:col-span-3 xl:col-span-1">
                <div className="flex mb-4">
                    <FaLayerGroup className='text-3xl text-[#5A67D8] hover:text-blue-400' />
                    <h1 className="text-3xl font-semibold text-[#2D3748] transition-all hover:scale-110">NewsBlog</h1>
                </div>
                <p className="text-[18px] text-[#718096]">© 2020. All Rights Reserved.</p>
                <p className="text-[#2D3748] text-[17px] font-bold">Design by <span className="text-[#5A67D8] font-bold">Company</span></p>
            </div>
            <div className="md:col-span-1">
                <h2 className="text-[20px] font-bold text-[#2D3748] mb-5">Useful links</h2>
                <ul className="grid grid-cols-1 gap-1.5">
                    {useFullLink.map((item, index) => (
                        <li
                            key={index}
                            className="text-[#718096] text-[18px]"
                        >
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="md:col-span-1">
                <h2 className="text-[20px] font-bold text-[#2D3748] mb-5">Categories</h2>
                <ul className="grid grid-cols-1 gap-1.5">
                    {categories.map((item, index) => (
                        <li
                            key={index}
                            className="text-[#718096] text-[18px]"
                        >
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="md:col-span-1">
                <h2 className="text-[20px] font-bold text-[#2D3748] mb-5">Social Media</h2>
                <ul className="grid grid-cols-1 gap-1.5">
                    {social.map((item, index) => (
                        <li
                            key={index}
                            className="text-[#718096] text-[18px]"
                        >
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    )
}

export default Footer
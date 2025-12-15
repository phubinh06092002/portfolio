import { FaLayerGroup } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";


const Header = () => {
    const link = [
        { id: 1, name: 'Home', link: '#' },
        { id: 2, name: 'More', link: 'more' },
        { id: 3, name: 'contact', link: 'contact' },
    ]

    return (
        <section className="w-full mx-auto md:px-[129px] lg:px-[136px] py-[22px] flex flex-col gap-5 md:flex-row items-center md:justify-between shadow-md bg-[#FFFFFF]">
            <div className="flex md:space-x-3">
                <FaLayerGroup className='text-3xl text-[#5A67D8] hover:text-blue-400' />
                <h1 className="text-3xl font-semibold text-[#2D3748] transition-all hover:scale-110">NewsBlog</h1>
            </div>
            <ul className="flex text-[20px] font-medium items-center justify-center space-x-4">
                {link.map((item) => (
                    <li key={item.id} className={`${item.id === 1 ? 'text-[#5A67D8]' : 'text-[#718096]'} flex items-center hover:text-blue-500 hover:scale-y-125`}>{item.name}
                        {item.id === 2 && <IoIosArrowDown className="text-[20px]" />}
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Header
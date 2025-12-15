import { FaBath, FaLifeRing } from "react-icons/fa";
import { FaBowlFood } from "react-icons/fa6";
import { GiClothes } from "react-icons/gi";


const Services = () => {
    const services = [
        {
            id: 1, name: 'Beauty', href: 'Beauty', icon: <FaBath className="text-[26px] text-[#5A67D8]" />
        },
        {
            id: 2, name: 'Fashion and style', href: 'Fashion', icon: <GiClothes className="text-[26px] text-[#5A67D8]" />
        },
        {
            id: 3, name: 'Food and wellness', href: 'Food', icon: <FaBowlFood className="text-[26px] text-[#5A67D8]" />
        },
        {
            id: 4, name: 'Lifestyle', href: 'Lifestyle', icon: <FaLifeRing className="text-[26px] text-[#5A67D8]" />
        },
    ]
    return (
        <section className="grid grid-cols-2 lg:grid-cols-4 mx-auto my-[57px] lg:my-[57px] xl:my-[72px] gap-7 px-[15px] md:px-[114px] lg:px-[136px] xl:px-[120px]">
            {services.map((service) => (
                <a
                    href={service.href}
                    key={service.id}
                    className="flex h-[130px] items-center justify-center bg-[#FFFFFF] shadow-md rounded-2xl  transition hover:scale-110 hover:shadow-blue-600 duration-500"
                >
                    <span>{service.icon}</span>
                    <h2 className="text-[20px] font-bold text-[#718096]">{service.name}</h2>
                </a>
            ))}
        </section>
    )
}

export default Services
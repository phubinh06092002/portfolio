import beauty1 from '../assets/img/beauty1.jpg'
import beauty2 from '../assets/img/beauty2.jpg'
import beauty3 from '../assets/img/beauty3.jpg'
import beauty4 from '../assets/img/beauty4.jpg'
import avatarImg1 from '../assets/img/avatartopick1.jpg'
import avatarImg2 from '../assets/img/avatartopick2.jpg'
import avatarImg3 from '../assets/img/avatartopick3.jpg'

import Avatar from './Avatar'
const BeautyDetail = () => {
    const beautys = [
        { img: beauty1, content: 'Natural Spa - Where you feel unique and special', avatar: avatarImg1, name: 'Isabella ava', date: 'July 13, 2020' },
        { img: beauty2, content: 'How to get Beautiful coloring Highlights this weak', avatar: avatarImg2, name: 'Charlotte mia', date: 'July 13, 2020' },
        { img: beauty3, content: 'New Hair Styles can look fabulous and shiny', avatar: avatarImg3, name: 'Elizabeth', date: 'July 13, 2020' },
        { img: beauty4, content: 'How our dreams should shine and spray beauty to us.', avatar: avatarImg1, name: 'Isabella ava', date: 'July 13, 2020' },
    ]
    return (
        <section
            data-aos='fade-up'
            data-aos-delay='500'
            className='py-24 md:px-[114px] lg:px-[136px] xl:px-[120px] bg-[#FFFFFF] px-[15px]'
        >
            <div className='flex justify-between mb-10'>
                <h2 className="font-bold text-[26px] text-[#2D3748]">Beauty</h2>
                <button className="font-medium text-[16px] text-[#718096] bg-[#E2E8F0] rounded-2xl px-5 py-1.5">View More</button>
            </div>
            <main className='grid grid-cols-1 xl:grid-cols-2 gap-7'>
                {
                    beautys.map((item, index) => (
                        <div key={index} className='rounded-2xl object-cover overflow-hidden text-[#2D3748] shadow-2xl shadow-[#0101010D] md:flex'>
                            <img src={item.img} alt="" className='w-full md:w-1/2' />
                            <div className='p-[25px]'>
                                <Avatar
                                    avatar={item.avatar}
                                    content={item.content}
                                    name={item.name}
                                    date={item.date}
                                    spanClass="text-[#2D3748]"
                                    textClass="text-[#2D3748]"
                                    contentClass="text-[#2D3748]"
                                />
                            </div>
                        </div>
                    ))
                }
            </main>
        </section>
    )
}

export default BeautyDetail
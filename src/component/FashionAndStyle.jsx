import fashionimg1 from '../assets/img/fashion1.jpg'
import fashionimg2 from '../assets/img/fashion2.jpg'
import fashionimg3 from '../assets/img/fashion3.jpg'
import avatarTopick1 from '../assets/img/avatartopick1.jpg'
import Avatar from './Avatar'

const FashionAndStyle = () => {
    const fashions = [
        { img: fashionimg1, content: 'An easy Guide to buying Denim & My favourite styles', avatar: avatarTopick1, name: 'Isabella ava', date: 'July 13, 2020' },
        { img: fashionimg2, content: 'The Satin Skirt & How to Wear it all year round fashion', avatar: avatarTopick1, name: 'Isabella ava', date: 'July 13, 2020' },
        { img: fashionimg3, content: "What I'll be Wearing this Party Season & the Festive", avatar: avatarTopick1, name: 'Isabella ava', date: 'July 13, 2020' },

    ]
    return (
        <section
            data-aos='fade-up'
            data-aos-delay='500'
            className="py-24 px-[15px] md:px-[114px] lg:px-[136px] xl:px-[120px] bg-[#F8F9FA]">
            <div className='flex justify-between mb-10'>
                <h2 className="font-bold text-[26px] text-[#2D3748]">Fashion and style</h2>
                <button className="font-medium text-[16px] text-[#718096] bg-[#E2E8F0] rounded-2xl px-5 py-1.5">View More</button>
            </div>
            <main className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7'>
                {
                    fashions.map((item, index) => (
                        <div key={index} className='rounded-2xl object-cover overflow-hidden text-[#2D3748] shadow-2xl shadow-[#0101010D]'>
                            <img src={item.img} alt="" className='w-full' />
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

export default FashionAndStyle
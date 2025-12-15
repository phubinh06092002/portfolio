import trendingimg1 from '../assets/img/trending1.jpg'
import trendingimg2 from '../assets/img/trending2.jpg'
import avatarImg2 from '../assets/img/avatartopick2.jpg'
import avatarImg3 from '../assets/img/avatartopick3.jpg'
import Avatar from './Avatar'
const Trending = () => {
    const trendings = [
        { img: trendingimg1, button: 'Sports', content: 'Playing footbal with your feet is one thing.', avatar: avatarImg2, name: 'Charlotte mia', date: 'July 13, 2020' },
        { img: trendingimg2, button: 'Fitness', content: 'New Hair Styles can look fabulous and shiny', avatar: avatarImg3, name: 'Elizabeth', date: 'July 13, 2020' },
    ]
    return (
        <section
            data-aos='fade up'
            data-aos-delay='300'
            className="px-[15px] bg-[#F8F9FA] lg:px-12 py-24"
        >
            <h2 className="text-[26px] font-bold text-[#2D3748] mb-10">Trending Now</h2>
            <main className="grid xl:grid-cols-2 gap-[30px]">
                {trendings.map((item, index) => (
                    <div
                        key={index}
                        className='rounded-2xl md:flex overflow-hidden bg-[#FFFFFF] items-center'
                    >
                        <div className='w-full md:w-1/2 md:mr-[25px]'>
                            <img src={item.img} alt="" className='w-full h-full object-cover' />
                        </div>
                        <div className='space-y-4 px-[25px] py-[25px] md:w-1/2'>
                            <button className='text-[#5A67D8] text-[26px] font-semibold px-5 py-[5px] bg-[#5A67D80D] rounded-2xl'>{item.button}</button>
                            <h3 className='text-[#2D3748] text-[22px] font-bold'>{item.content}</h3>
                            <p className='text-[18px] text-[#718096]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum necessitatibus nam quae sit qui praesentium.</p>
                            <div>
                                <Avatar
                                    name={item.name}
                                    date={item.date}
                                    avatar={item.avatar}
                                    textClass="text-[#2D3748]"
                                    spanClass="text-[#2D3748]"
                                    contentClass="text-[#2D3748]"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </main>
        </section>
    )
}

export default Trending
import topick1 from '../assets/img/topick1.jpg'
import topick2 from '../assets/img/topick2.jpg'
import topick3 from '../assets/img/topick3.jpg'
import avatarTopick1 from '../assets/img/avatartopick1.jpg'
import avatarTopick2 from '../assets/img/avatartopick2.jpg'
import avatarTopick3 from '../assets/img/avatartopick3.jpg'
import Avatar from './Avatar'
const TopPick = () => {
    const topPick = [
        { img: topick1, content: 'Fashion is Creating your Beauty image. The New fashion starts here', avatar: avatarTopick1, name: 'Isabella ava', date: 'July 13, 2020' },
        { img: topick2, content: 'The 5 Nonnegotiables of a Healthy Quarantine food that a Doctor Approved', avatar: avatarTopick2, name: 'Charlotte mia', date: 'July 13, 2020' },
        { img: topick3, content: 'Right food baked with natural ingredient, the use of best quality products', avatar: avatarTopick3, name: 'Elizabeth', date: 'July 13, 2020' },
    ]
    return (
        <section
            data-aos='fade-up'
            data-aos-delay='500'
            className="py-24 md:px-[114px] lg:px-[136px] xl:px-[120px] bg-[#FFFFFF] px-[15px]"
        >
            <h2 className="text-[26px] font-bold text-[#2D3748] mb-5">Top Pick's of this month</h2>
            <main className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7'>
                {
                    topPick.map((item, index) => (
                        <div key={index}
                            className='relative overflow-hidden object-cover rounded-2xl transition-all xl:hover:shadow-blue-900 xl:hover:scale-105'
                        >
                            <img src={item.img} alt="" className='w-full' />
                            <div className='absolute bottom-[25px] left-[25px]'>
                                <Avatar
                                    content={item.content}
                                    name={item.name}
                                    date={item.date}
                                    avatar={item.avatar}
                                    textClass="text-white"
                                    spanClass="text-white"
                                    contentClass="text-white"
                                />
                            </div>
                        </div>
                    ))
                }
            </main>
        </section>
    )
}

export default TopPick
const Avatar = ({ avatar, content, name, date, textClass, spanClass, contentClass }) => {
    return (
        <>
            <p className={`font-bold text-2xl mb-4 ${contentClass}`}>{content}</p>
            <div className='flex'>
                <img src={avatar} alt="" className='w-[58px] border-2 border-[#999999] rounded-full mr-2.5' />
                <p className={`text-[18px] font-medium ${textClass}`}>{name} <br /> <span className={`text-[16px] ${spanClass}`}>{date}</span></p>
            </div>
        </>
    )
}

export default Avatar
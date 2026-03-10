import { CircleUser, Wallet } from 'lucide-react'
import React from 'react'

const Card = ({icon:Icon,title,number,color}) => {
  return (
    <div>
      <div className={`${color}  h-40 w-70 rounded-xl shadow-2xl`}>
        
                <div className='h-20 flex  items-center  '>
                    {/* <CircleUser className='size-12 text-white'></CircleUser> */}
                    <Icon className='size-12 text-white'></Icon>
                </div>
                <div>
                  
                    <p className='ml-4 text-white'>{title}</p>
                    <p className='ml-4 text-white font-bold text-2xl'>{number}</p>

                </div>
            </div>

           
    </div>
  )
}

export default Card

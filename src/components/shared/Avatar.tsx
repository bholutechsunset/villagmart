import type { FC } from "react"

interface AvatarInterface {
  image:string
  title:string
  subtitle:string
}

const Avatar :FC<AvatarInterface> = ({image,title,subtitle}) => {
  return (
    <div>
         <div className="flex gap-3 items-center ">
          <img src={image} alt="avatar" className="w-12 h-12 rounded-full object-cover" />
          <div className="flex flex-col "> 
            <h1 className="font-bold">{title}</h1>
            <label className="text-sm">{subtitle}</label>
          </div>
         </div>
    </div>
  )
}

export default Avatar
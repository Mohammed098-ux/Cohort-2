import React, { type ReactElement } from 'react'

interface SideProps{
  icon: ReactElement,
  text: string,
  size: "md" | "sm" | "lg"
}

export const iconSizeVariants = {
  "sm":"size-2",
  "md":"size-4",
  "lg":"size-6"
}

const SideBarElement = (props: SideProps) => {
  return (
    <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 rounded-md p-2 mb-2 text-gray-800">
      {props.icon}
      <span>{props.text}</span>
    </div>
  )
}

export default SideBarElement

import React from 'react'

const Button = ({diabled,onClick,children}) => {
  return (
    <div onClick={onClick} className='px-32 py-8 text-white '>
      {children}
    </div>
  )
}

export default Button

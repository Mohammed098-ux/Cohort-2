import React, { type ReactElement } from 'react'

export interface ButtonProps {
    variant: "primary" | "secondary";
    size: "sm" | "md" | "lg";
    text: string;
    startIcon?: ReactElement ;
    endIcon?: ReactElement;
    onClick?:()=> void;
}

const variantStyles = {
    "primary":"bg-blue-600 hover:bg-blue-700 text-white",
    "secondary":"bg-purple-200 hover:bg-purple-300 text-purple-700"
}   

const defaultStyles = "rounded-md transition-colors font-medium"

const sizeStyles = {
    "sm":"py-1 px-2 text-sm",
    "md":"py-2 px-4 text-sm", 
    "lg":"py-3 px-6 text-base"
}

const Button = (props: ButtonProps) => {
  return (
   <button onClick={props.onClick} className={`${variantStyles[props.variant]} ${defaultStyles} ${sizeStyles[props.size]}`} >
    <div className='flex items-center'>
          {props.startIcon ? <div className='mr-2'>{props.startIcon}</div>: null} 
          {props.text}
    </div> 
   </button>
  )
}

export default Button
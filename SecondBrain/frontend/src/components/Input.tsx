function Input({placeholder,ref}: {placeholder:string,ref:any}){
    return <div>
        <input type="text" ref={ref} placeholder={placeholder} className="px-2 mb-4 py-2 border" onChange={onChange}/>
    </div>
}

export default Input
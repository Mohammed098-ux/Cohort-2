import { useEffect } from "react";
import { useRef } from "react";

export function usePrev(value){
    const ref = useRef();
    console.log("re-render happedn with new value" + value)

    useEffect(()=>{
        console.log("updated the ref.current value to be" + value)
        ref.current = value
    },[value])

    console.log("returned" + ref.current)
    return ref.current;
}

// it returns first, then it updates the current value 
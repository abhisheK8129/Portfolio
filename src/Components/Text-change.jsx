import React, { useEffect, useState } from 'react'


export const TextChange = () => {
    const myText = ["Hi, I'm Abhishek! I am a web Developer"]

    const [text,setText] = useState('')
    const [endValue, setEndVaue] = useState(0)
    const [isForward, setIsForward] = useState(true)
    const [index,setIndex] = useState(0)

    useEffect(() => {
      const textChanger = setInterval(() => {
        setText(myText[index].substring(0,endValue))
        if(isForward){
            setEndVaue((prev)=> prev + 1)
        }
        else{
            setEndVaue((prev)=> prev - 1)
        }
        if(endValue > myText[index].length + 5){
            setIsForward(false)
        }
        if(endValue < 4){
            setIsForward(true)
            setIndex((prev)=> prev & myText.length)
        }
      }, 50);
    
      return () => clearInterval(textChanger)
    }, [endValue,isForward,index, myText])
    
  return (
    <div className='transition ease-in-out duration-300'>
        {text}
    </div>
  )
}

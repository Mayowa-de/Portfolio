import React from 'react'
import { useEffect, useState } from 'react'


    const typewriter=({words, speed=150})=>{
        const [text, setText]=useState(0)
        const [wordIndex, setIndex]=useState(0)
        const[charIndex, setharIndex]=useState('');

        useEffect(()=>{
            const interval= setInterval(()=>{
                const currentWord= words[wordIndex];
                setText(currentWord.substring(0, charIndex + 1));
                setharIndex(prev => prev + 1);

                if(charIndex === currentWord.length){
                    clearInterval(interval);
                    setTimeout(()=>{
                        setCharIndex(0)
                    })
                }
            })
        })

    }
    export default function Hero() {
    return(
        <div></div>
    )
}

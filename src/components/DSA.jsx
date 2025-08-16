import React from 'react'
import Lecture from './Lecture'

export default function DSA() {
    let lectures=[
        {
            "comp":"Array",
            "linktolecture":"https://www.youtube.com/watch?v=37E9ckMDdTk&list=PLgUwDviBIf0rENwdL0nEH0uGom9no0nyB"
        },
         {
            "comp":"Recursion",
            "linktolecture":"https://www.youtube.com/watch?v=yVdKa8dnKiE&list=PLgUwDviBIf0rGlzIn_7rsaR2FQ5e6ZOL9"
        },
         {
            "comp":"Binary Search",
            "linktolecture":"https://www.youtube.com/watch?v=MHf6awe89xw&list=PLF6ChxadzFf8vjafLIxxbKUfarW4V4IOh"
        },
         {
            "comp":"linkedList",
            "linktolecture":"https://www.youtube.com/watch?v=cg6JGiXhQ9c&list=PLgUwDviBIf0rAuz8tVcM0AymmhTRsfaLU"
        },
         {
            "comp":"Bit Manipulation",
            "linktolecture":"https://www.youtube.com/watch?v=qQd-ViW7bfk&list=PLgUwDviBIf0rnqh8QsJaHyIX7KUiaPUv7"
        },
         {
            "comp":"Stack Queue",
            "linktolecture":"https://www.youtube.com/watch?v=tqQ5fTamIN4&list=PLgUwDviBIf0pOd5zvVVSzgpo6BaCpHT9c"
        },
         {
            "comp":"Sliding Window",
            "linktolecture":"https://www.youtube.com/watch?v=9kdHxplyl5I&list=PLgUwDviBIf0q7vrFA_HEWcqRqMpCXzYAL"
        },
         {
            "comp":"Greedy Algo",
            "linktolecture":"https://www.youtube.com/watch?v=DIX2p7vb9co&list=PLgUwDviBIf0rF1w2Koyh78zafB0cz7tea"
        },
         {
            "comp":"Binary Tree",
            "linktolecture":"https://www.youtube.com/watch?v=_ANrF3FJm7I&list=PLkjdNRgDmcc0Pom5erUBU4ZayeU9AyRRu"
        },
         {
            "comp":"Dynemic Programing",
            "linktolecture":"https://www.youtube.com/watch?v=FfXoiwwnxFw&list=PLgUwDviBIf0qUlt5H_kiKYaNSqJ81PMMY"
        },
         {
            "comp":"Graphs",
            "linktolecture":"https://www.youtube.com/watch?v=M3_pLsDdeuU&list=PLgUwDviBIf0oE3gA41TKO2H5bHpPd7fzn"
        },
         {
            "comp":"Tries",
            "linktolecture":"https://www.youtube.com/watch?v=dBGUmUQhjaM&list=PLgUwDviBIf0pcIDCZnxhv0LkHf5KzG9zp"
        },


    ]
  return (
    <div>
         <h1>Striver  Lectures</h1>
        {
            lectures.map(lecture=> <Lecture name={lecture.comp} link={lecture.linktolecture} />)
        }
         <h1 className='flex justify-center m-5'>sde sheet</h1>
                   <div className="flex  justify-center   bg-gray-100 m-10">
                    <li>
                      <a className='text-blue-800' href="https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/">Striver sde sheet</a>
                      </li>

                    </div>
        
    </div>
  )
}

import React from 'react'
import Lecture from './Lecture'

export default function Webdev() {
    let lectures=[
        {
            "name":"HTML Basic",
            "link":"https://www.youtube.com/watch?v=HcOc7P5BMi4",
        },
        {
            "name":"CSS",
            "link":"https://www.youtube.com/watch?v=ESnrn1kAD4E",
        },
        {
            "name":"tailwindCSS",
            "link":"https://www.youtube.com/watch?v=_9mTJ84uL1Q",
        },
        {
            "name":"JavaScript",
            "link":"https://www.youtube.com/watch?v=5hqLNHCq_l8&list=PLinedj3B30sDFRdgPYvjnBs2JsDdHPIMv"
        },
        {
            "name":"React_Js",
            "link":"https://www.youtube.com/watch?v=Eqj7xSKiTlo&list=PLinedj3B30sCHqHtgbjg1lSYgWebm1dyI",
        },
        {
            "name":"node_js",
            "link":"https://www.youtube.com/watch?v=ohIAiuHMKMI&list=PLinedj3B30sDby4Al-i13hQJGQoRQDfPo",
        },
        


    ]
  return (
    <div>
      
        <div className='p-9'>
                {
                    lectures.map(lecture=> <Lecture name={lecture.name} link={lecture.link} />)
                }
                
            </div>

      

    </div>
  )
}

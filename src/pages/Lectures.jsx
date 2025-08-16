import React from 'react'
import { Link } from 'react-router-dom';
import Card from '../components/Card';

export default function Lectures() {
     let courses=[
         {
             "name":"DSA",
             "image":"https://tse2.mm.bing.net/th/id/OIP.foCqCoRPaqyzD3TmQsQZsgHaH_?rs=1&pid=ImgDetMain&o=7&rm=3",
             "description":"Build Logic With Striver"
         },
         {
             "name":"Web_Dev",
             "image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKKpyvG1zKfyYnHmlVtrlBFs0qU_UfwrgbNw&s",
             "description":"Build Apps & web sites"
         },
         {
             "name":"Operating_System",
             "image":"https://media.licdn.com/dms/image/v2/D5612AQExcra78IJOvw/article-inline_image-shrink_1000_1488/article-inline_image-shrink_1000_1488/0/1708845254160?e=2147483647&v=beta&t=a29rzbrJNpRTORrsAKXcU_pToMC1mTiBiAr7Im_EP98",
             "description":"know the System"
         },
         {
             "name":"DBMS",
             "image":"https://www.shutterstock.com/image-illustration/dbms-database-management-system-concept-600nw-2391827465.jpg",
             "description":"Data & information"
         },
         {
             "name":"Computer_Network",
             "image":"https://t4.ftcdn.net/jpg/00/79/28/79/360_F_79287972_PypVlaroUY5N6A0ZF3mxMQuZEoTfJw9Z.jpg",
             "description":"learn Networks"
         },
       
      ];
     
  return (
    <div className='flex flex-wrap p-8 gap-9 scrollTo(0,0) '>
       {

        courses.map(course=> <Card title={course.name} image={course.image} description={course.description} />  )
       }
        
      
    </div>
  )
}

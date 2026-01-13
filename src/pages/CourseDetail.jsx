import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetail = () => {
  let params=useParams();
  console.log(params);
  console.log('params.detailId->'+params.detailId);
  
  
  return (
    <div><h1>Course Detail</h1></div>
  )
}

export default CourseDetail
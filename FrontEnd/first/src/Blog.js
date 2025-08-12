import React, { useState } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import CreatePostForm from './CreatePostForm';

export default function Blog() {
  const [blogCount,setBlogCount]=useState(0);
  return (
    <div>
                <Navbar></Navbar>
                <div>
            <h1>||||||||||||||||*Blog PAGE CONTENT||||||||||||||||||||</h1>
            <CreatePostForm></CreatePostForm>
            {/* <h1>Total Blog: {blogCount}</h1>
            <button onClick={()=>{setBlogCount(blogCount+1)}}>Add Blog </button>
            <button onClick={()=>{setBlogCount(blogCount-1)}}>Delete Blog </button> */}

        </div>
         <Footer></Footer>
    </div>
  )
}

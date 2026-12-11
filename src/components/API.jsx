import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'

const API = () => {
    const [post,setPost] = useState([])

    function handlePost() {
        axios.get("https://jsonplaceholder.typicode.com/posts")
        .then(res => {
            console.log(res.data);
            setPost(res.data)
        })
    }

    useEffect(() => {
        handlePost()
    }, [])

  return (
    <div>
         <h1>API Data</h1>
            <table border="1" cellPadding="10" cellSpacing="0">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>User ID</th>
                        <th>Title</th>
                        <th>Body</th>
                    </tr>
                </thead>

                <tbody>
                    {post.slice(0,10).map(i => (
                        <tr key={i.id}>
                            <td>{i.id}</td>
                            <td>{i.userId}</td>
                            <td>{i.title}</td>
                            <td>{i.body}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
    </div>
  )
}

export default API
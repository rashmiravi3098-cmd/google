import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'

const API2 = () => {
    const [post,setPost] = useState([])

    function handlePost() {
        axios.get("https://jsonplaceholder.typicode.com/photos")
        .then(res => {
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
                        <th>Album ID</th>
                        <th>Title</th>
                        <th>Image</th>
                    </tr>
                </thead>

                <tbody>
                    {post.slice(0, 10).map(i => (
                        <tr key={i.id}>
                            <td>{i.id}</td>
                            <td>{i.albumId}</td>
                            <td>{i.title}</td>
                            <td>
                                <img 
                                    src={i.thumbnailUrl} 
                                    alt={i.title}
                                    width="100"
                                    height="100"/>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
    </div>
  )
}

export default API2
import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'

const API3 = () => {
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
    <div className="container">
            <h1>API Image Cards</h1>

            <div className="card-container">
                {post.slice(0, 10).map(i => (
                    <div className="card" key={i.id}>
                        <img src={i.url} alt={i.title} />

                        <div className="card-content">
                            <h3>ID: {i.id}</h3>
                            <p><strong>Album ID:</strong> {i.albumId}</p>
                            <p>{i.title}</p>
                        </div>
                    </div>
                ))}
            </div>
    </div>
  )
}

export default API3
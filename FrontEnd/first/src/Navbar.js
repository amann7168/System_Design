import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <div>
        <h1>----------NAVBAR----------------</h1>
        <h4><NavLink to="/">Home</NavLink></h4>
        <h4><Link to="/about">About</Link> </h4>
        <h4><NavLink to="/blog">Blog</NavLink> </h4>
        <h4><Link to="/contact">Contact</Link> </h4>
        <h1>--------------------------</h1>

    </div>
  )
}

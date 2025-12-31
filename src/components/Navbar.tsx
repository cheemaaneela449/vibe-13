import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div>
    <Link href="/">Home</Link>
    <Link href="/contact">contact us</Link>
    <Link href="/about">About us</Link>  
    </div>
  )
}

export default Navbar

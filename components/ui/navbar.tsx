import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between p-6 border-b border-mist-800'>
        <Link href='/dashboard'>0G</Link>
    </nav>
  )
}

export default Navbar
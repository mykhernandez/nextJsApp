import Link from 'next/link'
import React from 'react'

const Navbar = () => {
    return (
        <div>
            <div >
                <ul className='navBar'>
                    <Link href="/aboutus">
                        <li>About</li>
                    </Link>
                    <Link href="/contactus">
                        <li>Contact Us</li>
                    </Link>
                    <Link href="/settings">
                        <li>Settings</li>
                    </Link>
                </ul>
            </div>
        </div>
    )
}

export default Navbar
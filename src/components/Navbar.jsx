import React from 'react'
import styles from '../Navbar.module.css'
const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>FOODIE</div>
      <div className={styles.links}>
        <a href="/">Home</a>
        <a href="#about">About</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#contact">Contact</a>
        <a href="#cart">🛒</a>
        <button className={styles.button}>Bookings Now</button>
      </div>
    </nav>
  )
}

export default Navbar
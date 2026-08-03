import React, { useContext, useRef, useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import { ShopContext } from '../../Context/ShopContext';
import nav_dropdown from '../Assets/nav_dropdown.png';

const Navbar = () => {
  let [menu, setMenu] = useState('shop');
  const { getTotalCartItems } = useContext(ShopContext);

  const menuRef = useRef();

  const dropdown_toggle = (e) => {
    menuRef.current.classList.toggle('nav-menu-visible');
    e.target.classList.toggle('open');
  };

  return (
    <div className='nav'>
      <Link
        to='/'
        onClick={() => {
          setMenu('shop');
        }}
        style={{ textDecoration: 'none' }}
        className='nav-logo'
      >
        <img src={logo} alt='logo' />
        <p>Bhakti Furnitures</p>
      </Link>
      <img
        onClick={dropdown_toggle}
        className='nav-dropdown'
        src={nav_dropdown}
        alt=''
      />
      <ul ref={menuRef} className='nav-menu'>
        <li
          onClick={() => {
            setMenu('Shop');
          }}
        >
          <Link to='/' style={{ textDecoration: 'none' }}>
            Shop
          </Link>
          {menu === 'Shop' ? <hr /> : <></>}
        </li>
        <li
          onClick={() => {
            setMenu('Beds');
          }}
        >
          <Link to='/Beds' style={{ textDecoration: 'none' }}>
            Beds
          </Link>
          {menu === 'Beds' ? <hr /> : <></>}
        </li>
        <li
          onClick={() => {
            setMenu('Sofa');
          }}
        >
          <Link to='/Sofa' style={{ textDecoration: 'none' }}>
            Sofa
          </Link>
          {menu === 'Sofa' ? <hr /> : <></>}
        </li>
        {/* <li
          onClick={() => {
            setMenu('Bed Side Table');
          }}
        >
          <Link to='/BedSideTable' style={{ textDecoration: 'none' }}>
            Bed Side Table
          </Link>
          {menu === 'Bed Side Table' ? <hr /> : <></>}
        </li> */}
         <li
          onClick={() => {
            setMenu('Mattress');
          }}
        >
          <Link to='/Mattress' style={{ textDecoration: 'none' }}>
            Mattress
          </Link>
          {menu === 'Mattress' ? <hr /> : <></>}
        </li>

        <li
          onClick={() => {
            setMenu('Plastics');
          }}
        >
          <Link to='/Plastics' style={{ textDecoration: 'none' }}>
            Plastics
          </Link>
          {menu === 'Plastics' ? <hr /> : <></>}
        </li>
      </ul>
      <div className='nav-login-cart'>
        {localStorage.getItem('auth-token') ? (
          <button
            onClick={() => {
              localStorage.removeItem('auth-token');
              window.location.replace('/');
            }}
          >
            Logout
          </button>
        ) : (
          <Link to='/login' style={{ textDecoration: 'none' }}>
            <button>Login</button>
          </Link>
        )}
        <Link to='/cart'>
          <img src={cart_icon} alt='cart' />
        </Link>
        <div className='nav-cart-count'>{getTotalCartItems()}</div>
      </div>
    </div>
  );
};

export default Navbar;

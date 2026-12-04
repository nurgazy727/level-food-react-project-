import './header.css'
import logo from '../../img/image_logo.svg'
import { NavLink } from 'react-router-dom'
import { SlBasket } from "react-icons/sl";

function Header({massive}) {

    return(
        <div className='header'>
            <div className='desctop'>
                <NavLink to="/" ><img src={logo} alt="" /></NavLink>
                <div className='nav'>
                    <NavLink to='/' className='link'>О компании</NavLink>
                    <NavLink to='/' className='link'>Товары</NavLink>
                    <NavLink className='link'>Сертификаты</NavLink>
                </div>
                <div className='ccc'>
                    <NavLink className='ct' to='/cart'><span className='numb'>{ massive > 0 ? massive : '' }</span><SlBasket size={30} /></NavLink>
                    <button>Сделать заказ</button>
                </div>
            </div>
            
            <div className='mobide'>
                <NavLink to="/" ><img src={logo} alt="" /></NavLink>
                <div className='ccc'>
                    <NavLink to='/cart'><SlBasket size={25} /></NavLink>
                </div>
            </div>
        </div>
    )
}

export default Header;
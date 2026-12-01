import './header.css'
import logo from '../../img/image_logo.svg'
import { NavLink } from 'react-router-dom'


function Header() {
    return(
        <div className='header'>
            <div className='desctop'>
                <img src={logo} alt="" />
                <div className='nav'>
                    <NavLink className='link'>О компании</NavLink>
                    <NavLink className='link'>Товары</NavLink>
                    <NavLink className='link'>Сертификаты</NavLink>
                </div>
                <div className='ccc'>
                    <NavLink className='link' to='/cart'>Корзина</NavLink>
                    <button>Сделать заказ</button>
                </div>
            </div>
            
            <div className='mobide'>
                <img src={logo} alt="" />
                <div>
                    <button>Сделать заказ</button>
                </div>
            </div>
        </div>
    )
}

export default Header;
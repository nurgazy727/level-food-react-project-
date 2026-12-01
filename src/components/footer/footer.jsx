import { NavLink } from 'react-router-dom'
import './footer.css'
import llimg from '../../img/llidk.png'


function Footer() {
    return(
        <div className='footer'>
            <div className='ltext'>
                <NavLink className='link'>О компании</NavLink>
                <NavLink className='link'>Товары</NavLink>
                <NavLink className='link'>Сертификаты</NavLink>
            </div>

                <img src={llimg} alt="" />
                
            <div className='rtext'>
                <NavLink className='link'>8-939-748-21-49   8-917-924-11-89</NavLink>
                <NavLink className='link'>level.food2023@yandex.ru</NavLink>
                <NavLink className='link'>Республика Татарстан, <br /> г Казань, ул Родины, зд. 2 к. <br /> 3, помещ. 207</NavLink>
                <NavLink className='link'>ООО "ЛЕВЕЛ ФУД"</NavLink>
            </div>
        </div>
    )
}

export default Footer;
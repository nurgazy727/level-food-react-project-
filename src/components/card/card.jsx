import './card.css'
import { useNavigate } from 'react-router-dom';

function Card({ data }) {

    const navigate = useNavigate()


    return(

        <div className='card'>
            <img src={data.image} alt="" />
            <h3>{data.name}</h3>
            <p>{data.desc}</p>
            <p>{data.price}</p>
            <div className='bttn'>
                <button>Заказать</button>
                <button onClick={() => navigate(`/detail/${data.id}`)}>Подробнее</button>
            </div>
        </div>
    )
}


export default Card;
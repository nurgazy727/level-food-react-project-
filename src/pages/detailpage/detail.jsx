import './detail.css'
import { useParams } from 'react-router-dom';
import { product } from '../../data';
import Card from '../../components/card/card';
import { useState } from 'react';


function DetailPage({ AddToCart }) {

    const { id } = useParams()
    const changeType = Number(id)

    const finedProduct = product.find((item) => item.id === changeType)
    const [count, setCount] = useState(1)

    function handleBuy() {
        AddToCart(finedProduct, count)
        alert("Товар добавлен в корзину")
    }

    return (
        <div className='detail'>
            <div className='detailCont'>
                <img src={finedProduct.image} alt="" />
                <div className='blockR'>
                    <div className='desc'>
                        <h2>{finedProduct.name}</h2>
                        <p>{finedProduct.desc}</p>
                        <h3>{finedProduct.price}</h3>
                    </div>
                    <div className='button'>
                        <button className='buy' onClick={handleBuy}>Заказать</button>
                        <div className='counter'>
                            <button onClick={() => count > 1 ? setCount(count - 1) : 1}>-</button>
                            <span>{count}</span>
                            <button onClick={() => setCount(count + 1)}>+</button>
                        </div>

                    </div>
                </div>
            </div>

            <div className='bottom-block'>
                <div>
                    <h2>Добавьте к заказу</h2>
                </div>
                <div className='grid'>
                    {
                        product.map((item) => <Card data={item} />)
                    }
                </div>
            </div>
        </div>
    )
}

export default DetailPage;
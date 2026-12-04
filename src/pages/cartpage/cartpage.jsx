import './cartpage.css'

function CartPage({cart, remove}) {
    return(
        <div className='cart-main'>
            <h2>{cart.length ? 'Корзина' : 'Корзина пуста'}</h2>
            {
                cart.map(item => (
                    <div className='cart-item'>
                        <img src={item.image} alt="" />
                        <div>
                            <h3>{item.name}</h3>
                            <p>{item.count} штук</p>
                            <p>{item.price * item.count} рублей</p>
                            <button onClick={() => remove(item.id)}>Удалить</button>
                        </div>
                       
                    </div>
                ))
            }
        </div>
    )
}

export default CartPage;
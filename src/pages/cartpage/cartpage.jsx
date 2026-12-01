import './cartpage.css'

function CartPage({cart}) {
    return(
        <div className='cart-main'>
            <h2>{cart.length ? 'Корзина' : 'Корзина пуста'}</h2>
            {
                cart.map(item => (
                    <div className='cart-item'>
                        <img src={item.image} alt="" />
                        <h3>{item.name}</h3>
                        <p>{item.count} штук</p>
                        <p>{item.price * item.count} рублей</p>
                        <button >Удалить</button>
                    </div>
                ))
            }
        </div>
    )
}

export default CartPage;
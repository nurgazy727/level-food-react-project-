import './homrpage.css'
import main from '../../img/meat.png'
import arrow from '../../img/arrow.svg'
import { NavLink } from 'react-router-dom'
import { product } from '../../data'
import Card from '../../components/card/card'
import s4c1img from '../../img/s4c1img.png'
import s4c2img from '../../img/s4c2img.png'
import s6img from '../../img/master.png'
import s7img1 from '../../img/map.png'
import s7img2 from '../../img/LFl.png'


function HomePage() {

    const blocks = [
        { title: 'Профессионализм', desc: 'Квалифицированные сотрудники с многолетним опытом работы ' },
        { title: 'Цена-качество', desc: 'Оптимальное соотношение стоимости и качества премиальной продукции' },
        { title: 'Опт и розница', desc: 'Работаем как с оптовыми поставками, так и с розничной доставкой' },
        { title: 'Гарантии', desc: 'Долгосрочные гарантии на свежесть и качество продукции' },
        { title: 'Особые условия', desc: 'Специальные условия для постоянных клиентов и партнеров' },
        { title: 'Высокий сервис', desc: 'Индивидуальный подход и высокий уровень обслуживания клиентов' },
    ]

    return (
        <div>
            <div className='maincont'>
                <div className='block-left'>
                    <h1>Level food - ваши качественные поставки премиального мяса</h1>
                    <p>Мы - динамично развивающаяся компания в сфере ресторанного бизнеса (Horeca) с индивидуальным подходом к каждому клиенту</p>
                    <button>Сделать заказ</button>
                </div>
                <img src={main} alt="" />
            </div>

            <div className='s2'>
                {
                    blocks.map((item) => {
                        return (
                            <div className='item'>
                                <img src={arrow} alt="" />
                                <h4>{item.title}</h4>
                                <p>{item.desc}</p>
                            </div>
                        )
                    })
                }
            </div>

            <div className='s3'>
                <div className='Title'>
                    <NavLink >Товары</NavLink>
                    <NavLink>Смотреть все</NavLink>
                </div>
                <div className='product-item'>
                    {
                        product.map((item) => <Card data={item} />)

                    }
                </div>
            </div>

            <div className='s4'>
                <div className='s4-title'>
                    <h3>Ваше лучшее мясо - здесь!</h3>
                </div>
                <div className='s4-c1'>
                    <div className='s4f'>
                        <p>     Level Food — это синоним премиального качества и <br /> широкого ассортимента мясной продукции. Мы гордимся <br /> тем, что предлагаем нашим клиентам только лучшее мясо, <br /> соответствующее высочайшим стандартам. Каждый продукт <br /> проходит строгий контроль качества, чтобы вы могли быть <br /> уверены в его свежести, вкусе и пользе.</p>
                    </div>
                    <div className='s4f'>
                        <img src={s4c1img} alt="" />
                    </div>
                </div>

                <div className='s4-c2'>
                    <div className='s4f'>
                        <img src={s4c2img} alt="" />
                    </div>
                    <div className='s4f'>
                        <p className='endtext'>
                            Разнообразие продукции позволяет удовлетворить запросы <br /> даже самых взыскательных клиентов. Мы предлагаем как <br /> оптовые поставки для ресторанов и предприятий HoReCa, <br /> так и розничные заказы для частных клиентов. Благодаря <br /> собственному логистическому парку и складу в Казани, мы <br /> обеспечиваем быструю доставку и всегда поддерживаем <br /> оптимальный запас продукции. <br />
                            <br />
                            Level Food — это не просто поставщик мяса, это гарантия <br /> качества, свежести и высокого сервиса. Мы ценим каждого <br /> клиента и стремимся предложить лучшее, чтобы ваши блюда <br /> всегда были безупречными.
                        </p>
                    </div>
                </div>
            </div>

            <div className='tt'></div>

            <div className='s5'>
                <h2>МЫ РАБОТАЕМ НА КАЧЕСТВО</h2>

                <p>В нашей компании индивидуальный подход к каждому клиенту, что делает нашу компанию <br /> уникальной на рынке. <br />
                    <br />
                    Свой логистический парк автомобилей с холодильными  камерами позволяет <br /> быстро и  качественно доставить продукцию , с соблюдением всех условий <br /> хранения и транспортировки. <br />
                    <br />
                    Так же у нас есть свой склад в городе Казани, что даёт нам преимущество <br /> в плане наличия товара.
                </p>
            </div>

            <div className='s6'>
                <div>
                    <h2>Наш мастер-класс - как это было?</h2>
                </div>
                <div className='s6f'>
                    <img src={s6img} alt="" />
                </div>
            </div>

            <div className='s7'>
                <h2>Где мы находимся?</h2>
                <div className='fs7'>
                    <div className='s7b'>
                        <div>
                            <h3>Адрес</h3>
                            <p>Улица Родины, 2​207 офис; 2 этаж Родина м-н,  Советский район, Казань, 420087</p>
                        </div>
                        <img src={s7img1} alt="" />
                    </div>
                    <div className='s7b'>
                        <div>
                            <h3>Как нас найти?</h3>
                        </div>
                        <img src={s7img2} alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomePage;
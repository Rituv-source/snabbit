import React, { useEffect,useState } from 'react';
import './Cart.css';
import Cart_card from '../components/Cart_card';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLeftLong } from '@fortawesome/free-solid-svg-icons';

function Cart({useremail})
{
    const [cart_items,setCart_items] = useState([]);
    useEffect(() => {
        fetchCart_items();
    }, [useremail]);
    const fetchCart_items = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/snabbitbackend/api/cart/${useremail}`);
            console.log("Data received:", response.data);
            setCart_items(response.data);
        } catch (error) {
            console.error('Error fetching cart items:', error);
        }
    };
    
    const Total_amount= cart_items.reduce((total,item)=> total + item.price,0);

    return (
        <>
            <section className="cart">
                <div className='d-flex fs-1 align-items-center mt-5 gap-5 ms-5 ps-5'>
                <FontAwesomeIcon icon={faLeftLong} className='left-icon' onClick={()=>{window.history.back()}}/>
                <div className='cart-title fs-1'>Your Cart</div>
                </div>
                <div className='card_collection mt-5'>
                    {cart_items.map((item, index) => (<Cart_card 
                    key={item.uniqueid || item.id || `${item.name}-${index}`}
                    name={item.name}
                    time={item.time}
                    price={item.price}  
                    imageUrl={item.imageUrl}
                    uniqueid={item.uniqueid}
                    fetchCart_items={fetchCart_items}
                    useremail={useremail}
                    />))}
                 </div>
                 <div className="total_line border border-2 border-dark m-5 "></div>
                 <div className='Total_amount m-5 fs-1 fw-bold text-end'>₹{Total_amount}:Total Amount</div>
            </section>
        </>
    )
}

export default Cart;
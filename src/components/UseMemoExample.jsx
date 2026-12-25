import React, { useState, useMemo } from 'react';

// useMemo is a React Hook
// It remembers the calculated result
// It avoids unnecessary recalculation

const UseMemoExample = () => {

  const [price, setPrice] = useState(100);
  const [quantity, setQuantity] = useState(2);
  const [count, setCount] = useState(0);


  const total = useMemo(() => {
    console.log("Total Calculation");
    return price * quantity;
  }, [price, quantity]);

  return (
    <div>
      <div className="container">
        <div className="row">
          <div className="col-md-6">

            <h2>Product Details</h2>

            <h3>Price: ₹{price}</h3>

            <h3>Quantity: {quantity}</h3>

            <h1>Total: ₹{total}</h1>

            <button
              className="btn btn-success m-2"
              onClick={() => setPrice(price + 10)}
            >
              Increase Price
            </button>

            <button
              className="btn btn-danger m-2"
              onClick={() => setPrice(price - 10)}
            >
              Decrease Price
            </button>

            <br />

            <button
              className="btn btn-primary m-2"
              onClick={() => setQuantity(quantity + 1)}
            >
              Increase Quantity
            </button>

            <button
              className="btn btn-warning m-2"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              Decrease Quantity
            </button>

            <hr />

            <h3>Counter: {count}</h3>

            <button
            
              onClick={() => setCount(count + 1)}
            >
              Increase Count
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default UseMemoExample;
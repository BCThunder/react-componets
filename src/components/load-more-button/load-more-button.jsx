import "./styles.css"
import { useState } from "react";

function LoadMoreButton() {
    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState([]);
    const [count, setCount] = useState(0);

    // https://dummyjson.com/products?limit=20&skip=

    return (
        <div className="container">

        </div>
    );
}

export default LoadMoreButton
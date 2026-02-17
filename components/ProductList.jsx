import axios from 'axios';
import React, { useEffect, useState } from 'react';

function ProductList() {
	const [products, setProducts] = useState();
	// useEffect : 컴포넌트 렌더링 되자마자 사용되는 것, 데이터 한번만 불러올때 빈데이터 [] 넣기
	useEffect(() => {
		axios.get('http://localhost:4000/products').then(response => {
			setProducts(response.data);
		});
	}, []);
	console.log(products);

	return (
		<ul>
			{products &&
				products.map(product => {
					return <li key={product.id}>{product.name}</li>;
				})}
		</ul>
	);
}

export default ProductList;

import axios from 'axios';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import styles from './ProductList.module.css';
import Link from 'next/link';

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
					return (
						<li key={product.id} className={styles.item}>
							<Link href={`/products/${product.id}`}>
								<div>
									{/* <img src="" alt=""></img> */}
									<Image
										alt={product.name}
										src={product.imageUrl}
										width={250}
										height={250}
									></Image>
								</div>
								<div>{product.name}</div>
							</Link>
						</li>
					);
				})}
		</ul>
	);
}

export default ProductList;

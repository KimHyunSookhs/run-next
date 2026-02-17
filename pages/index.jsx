import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductList from '@/components/ProductList';

function ProductPage() {
	// 사용하는 상태
	return (
		<div>
			<h1>상품 목록 페이지</h1>
			<ProductList></ProductList>
		</div>
	);
}

/**
 1. 상품 목록 페이지 - '/'
 2. 상품 상세 페이지 - '/productId'
 3. 장바구니 페이지 - '/carts'
 */

export default ProductPage;

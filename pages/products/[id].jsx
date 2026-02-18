import ProductHeader from '@/components/ProductHeader';
import axios from 'axios';

export default function ProductDetailPage({ message, productInfo }) {
	const headerTitle = '상품 상세 페이지';

	return (
		<div>
			<ProductHeader title={headerTitle}></ProductHeader>
			ProductDetailPage : {message}
			<p>{productInfo.name}</p>
		</div>
	);
}

export async function getServerSideProps(context) {
	// id는 동적 라우팅하는 값과 같아야함
	const id = context.params.id;
	const response = await axios.get(`http://localhost:4000/products/${id}`);
	return {
		props: { message: '서버데이터', productInfo: response.data },
	};
}

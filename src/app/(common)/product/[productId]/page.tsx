// BY DEFAULT: SERVER COMPONENT
export default async function ProductItemPage(
  props: PageProps<'/product/[productId]'>
) {
  const params = await props.params; // { productId: '123456' }
  const searchParams = await props.searchParams; // { name: 'cola', price: '33' }
  console.log(searchParams);
  return <div>ProductItemPage: {params.productId}</div>;
}

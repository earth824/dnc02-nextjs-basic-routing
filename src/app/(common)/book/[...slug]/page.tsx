export default async function BookSlugPage(
  props: PageProps<'/book/[...slug]'>
) {
  const params = await props.params;
  console.log(params);
  return <div>BookSlugPage</div>;
}

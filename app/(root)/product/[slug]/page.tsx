import { getProductBySlug } from "@/lib/actions/product.actions";
import NotFoundPage from "@/app/not-found";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ProductImages from "@/components/shared/product/product-images";

const ProductDetailPage = async (props: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await props.params;
  const product = await getProductBySlug(slug);
  if (!product) NotFoundPage();
  return (
    <>
      <section>
        <div className="grid grid-cols-1 md:grid-cols-5">
          {/* image column*/}
          <div className="col-span-2"><ProductImages images={product.images}/></div>
          {/*detail column*/}
          <div className="col-span-2 p-5">
            <div className="flex flex-col gap-6">
              <p>
                {product?.brand}/
                {product?.category}
              </p>
              <h1 className="h3-bold">{product?.name}</h1>
              <p>
                {product?.rating} از{product?.numReviews}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="w-24 rounded-full bg-green-100 text-green-700 px-3 py-2">
                  {product?.price}
                </div>
              </div>
            </div>
            <div className="mt-10">
              <p className="font-semibold">توضیحات</p>
              <p>{product?.description}</p>
            </div>
          </div>
          {/*action column*/}
          <div>
            <Card>
              <CardContent className="p-4">
                <div className="mb-2 flex justify-between">
                  <div>قیمت محصول</div>
                  <div>{product.price} تومان </div>
                </div>
                <div className="mb-2 flex justify-between">
                  <div>موجودی کالا</div>
                  <div>
                    {product.stock > 0 ? (
                      <Badge variant="outline">موجود در انبار</Badge>
                    ) : (
                      <Badge> کالا موجود نیست</Badge>
                    )}
                  </div>
                </div>
                {product?.stock > 0 && (
                  <div className="flex-center mt-6">
                    <Button
                      variant="outline"
                      className="w-full bg-black text-white"
                    >
                      + اضافه به سبد خرید
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetailPage;

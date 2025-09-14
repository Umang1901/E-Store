import Link from 'next/link'
import Image from 'next/image'
import styles from '@/styles/productbox.module.css'


export default function ProductBox({product}) {
  return (
    <div className={`${styles.card} bg-white p-4 rounded-lg m-1 shadow-md hover:shadow-lg`}>
      <Link href={"/store/product-details/" + product.id}>
        <Image width={300} height={450} src={product.images[0]} alt={product.title} className={`${styles.productImage} w-full h-auto object-cover rounded-md`}/>
      </Link>
      <div className="mt-4">
        <h3 className="text-sm min-h-[70px] font-semibold text-gray-800">{product.title}</h3>
        <p className="text-gray-900 font-semibold mt-2">${product.price}</p>
        <button className="mt-4 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-600">Buy Now</button>
      </div>
    </div>
  )
}



// export default function ProductBox() {
//   return (
//     <div className={`${styles.card} bg-white p-4 rounded-lg shadow-md hover:shadow-lg`}>
//       <Link href={"/"}>
//         <Image width={300} height={150} src={"https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp"} alt={"test"} className={`${styles.productImage} w-full h-8 object-cover rounded-md`}/>
//       </Link>
//       <div className="mt-4">
//         <h3 className="text-sm min-h-[70px] font-semibold text-gray-800">{"iPhone 9"}</h3>
//         <p className="text-gray-900 font-semibold mt-2">$ 549</p>
//         <button className="mt-4 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-600">Buy Now</button>
//       </div>
//     </div>
//   )
// }

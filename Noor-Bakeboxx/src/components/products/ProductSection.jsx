// import brownie from "../../assets/brownie.jpg";
// import nankhatai from "../../assets/nankhatai.jpg";
// import roll from "../../assets/roll.jpg";
// import biscuits from "../../assets/biscuits.jpg";
// import ScrollReveal from "../ScrollReveal";
// import ProductCard from "./ProductCard";


// function ProductSection() {
//   return (
//     <section className="product-section" >
//      <ScrollReveal><h1 className="section-title" id="menu">Our Delicious Treats</h1></ScrollReveal>
//       <p>Freshly baked with love!</p>

//       {/* Scroll animation for product cards */}
//       <div className="product-container">

//         <ScrollReveal>
//           <ProductCard
//            image={brownie}
//            name="Chocolate Brownie"
//            price={450}
//            description="Chocolate Brownie"
//           />

//         </ScrollReveal>

//         <ScrollReveal>
//              <ProductCard
//                 image={nankhatai}
//             name="Nankhatai"
//             price={300}
//             description="Nankhatai Cookies"
//             />
//         </ScrollReveal>

//         <ScrollReveal>
//              <ProductCard
//                image={roll}
//             name="Cinnamon Roll"
//             price={350}
//             description="Cinnamon Roll"
//             />
//         </ScrollReveal>
//                <ScrollReveal>
//              <ProductCard
//                image={biscuits}
//             name="Biscuits"
//             price={500}
//             description="Choco Biscuits"
//             />
//         </ScrollReveal>

//       </div>
//     </section>
//   );
// }

// export default ProductSection;

import ProductCard from "./productCard";
import ScrollReveal from "../ScrollReveal";




import { products } from "../../data/products.js";


import brownie from "../../assets/brownie.jpg";
import nankhatai from "../../assets/nankhatai.jpg";
import roll from "../../assets/roll.jpg";
import cookies from "../../assets/cookies.jpg";
import cupcakes from "../../assets/cupcakes.jpg";


const productImages = {
  1: brownie,
  2: nankhatai,
  3: roll,
  4: cookies,
  5:cupcakes,
};


function ProductSection() {
  return (
    <section className="product-section">
      <ScrollReveal>
        <h1 className="section-title" id="menu">
          Our Delicious Treats
        </h1>
      </ScrollReveal>


      <p>Freshly baked with love!</p>


      <div className="product-container">
   
{products.map((product) => (
  <ScrollReveal key={product.id}>
    <ProductCard
      image={productImages[product.id]}
      name={product.name}
      price={product.price}
      description={product.description}
      inStock={product.inStock}
      left={product.left}
    />
  </ScrollReveal>
))}

      </div>
    </section>
  );
}


export default ProductSection;
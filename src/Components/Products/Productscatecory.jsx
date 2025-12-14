import React from "react";
import "./Productscatecory.css";
import { useParams } from "react-router-dom"; // eslint-disable-line
import { motion } from "framer-motion"; // eslint-disable-line
import ProductsHero from "./Producthero";

// Import all product images
// Oils & Flour
import sunflowerOil from "/src/assets/p2.webp";
import wheatFlour from "/src/assets/p1.webp";

// Beverages
import energyApple from "/src/assets/b1.webp";
import energyCherry from "/src/assets/b2.webp";
import energyCranberry from "/src/assets/b3.webp";
import energyGuava from "/src/assets/b4.webp";
import juices from "/src/assets/b5.webp";
import water from "/src/assets/b7.webp";


// Pasta
import pastaPigtail from "/src/assets/pa1.webp";
import pastaSnail from "/src/assets/pa2.webp";
;
import pastaFrilled from "/src/assets/pa3.webp";
import pastaSquares from "/src/assets/pa4.webp";
import pastaSpindle from "/src/assets/pa5.webp";
import pastaHornlets from "/src/assets/pa6.webp";
import pastaElbow from "/src/assets/pa7.webp";
import pastaSpaghetti from "/src/assets/pa11.webp";
import pastaSanremo from "/src/assets/pa8.webp";
import pastaFitttezta from "/src/assets/pa9.webp";
import pastaGergely from "/src/assets/pa10.webp";

// Dates
import datesRashodia from "/src/assets/d1.webp";
import datesSabbakah from "/src/assets/d2.webp";
import datesNabtit from "/src/assets/d3.webp";
import datesSukary from "/src/assets/d4.webp";
import datesSuqi from "/src/assets/d5.webp";
import datesAjwa from "/src/assets/d6.webp";
import datesKhalasKharej from "/src/assets/d7.webp";
import datesKhalasHasa from "/src/assets/d8.webp";
import datesKhalasQasem from "/src/assets/d9.webp";
import datesSirri from "/src/assets/d10.webp";
import datesNaboot from "/src/assets/d11.webp";
import datesBarhee from "/src/assets/d12.webp";

// Sweets
import sweetsLollipop from "/src/assets/lolippaps.webp";
import sweetsWafer from "/src/assets/waffles.webp";
import sweetsChocolates from "/src/assets/assort.webp";
import sweetsCandy from "/src/assets/candy.webp";
import sweetsToffee from "/src/assets/tofee.webp";
import sweetsBubblegum from "/src/assets/bubblegum.webp";

// Bakery
import bakeryCakes from "/src/assets/cakes.webp";
import bakeryCupcakes from "/src/assets/cupcake.webp";
import bakeryCookies from "/src/assets/cookiees.webp";

// Fruits
import fruitDurian from "/src/assets/f1.webp";
import fruitMango from "/src/assets/f2.webp";
import fruitMangosteen from "/src/assets/f3.webp";
import fruitDragon from "/src/assets/f5.webp";
import fruitRambutan from "/src/assets/f4.webp";
import fruitLychee from "/src/assets/f18.webp";
import fruitLongan from "/src/assets/f6.webp";
import fruitJackfruit from "/src/assets/f7.webp";

import fruitGuava from "/src/assets/f8.webp";
import fruitPomelo from "/src/assets/f9.webp";
import fruitPassion from "/src/assets/f10.webp";
import fruitCoconut from "/src/assets/f11.webp";
import fruitPineapple from "/src/assets/f12.webp";
import fruitGrapes from "/src/assets/f13.webp";
import fruitLemon from "/src/assets/f19.webp";
import fruitBanana from "/src/assets/f14.webp";
import fruitWatermelon from "/src/assets/f15.webp";
import fruitApple from "/src/assets/f16.webp";
import fruitOrange from "/src/assets/f17.webp";

// Vegetables
import vegBabycorn from "/src/assets/v1.webp";
import vegAsparagus from "/src/assets/v2.webp";
import vegOkra from "/src/assets/v3.webp";
import vegPeppercorns from "/src/assets/v4.webp";
import vegChilly from "/src/assets/v5.webp";

import vegTurmeric from "/src/assets/v6.webp";
import vegGalanga from "/src/assets/v7.webp";

import vegPapaya from "/src/assets/v8.webp";
import vegShallot from "/src/assets/v9.webp";
import vegLimeleaves from "/src/assets/v10.webp";
import vegWingedbeans from "/src/assets/v11.webp";
import vegPeppermint from "/src/assets/v12.webp";

import vegEggplant from "/src/assets/v13.webp";
import vegCoriander from "/src/assets/v14.webp";
import vegSpringonion from "/src/assets/v15.webp";

// Other Foods
import otherRedmeat from "/src/assets/o1.webp";
import otherOrganic from "/banner5.webp";
import otherRice from "/src/assets/o3.webp";

import ProductsSlider from "../Productslide";
import CTASection from "../Cta";
import { style } from "framer-motion/client"; // eslint-disable-line

const ProductCategory = () => {
  const { category } = useParams();

  const productCategories = {

    beverages: {
      title: "Beverages",
      heroImg: "/images/beverages.jpg", 
      description: "Refreshing energy drinks and premium juices to keep you energized and hydrated throughout the day.",
      products: [
        { name: "Energy Drinks - Apple Pear", image: energyApple },
        { name: "Energy Drinks - Cherry Lime", image: energyCherry },
        { name: "Energy Drinks - Crisp Cranberry", image: energyCranberry },
        { name: "Energy Drinks - Pineberry Guava", image: energyGuava },
        { name: "Fresh Juices", image: juices },
        { name: "Drinking Water", image: water },
      ],
    },
 
    pasta: {
      title: "Pasta",
      heroImg: "/images/pasta.jpg",
      description: "Wide variety of pasta shapes and types, perfect for creating delicious Italian and international dishes.",
      products: [
        { name: "Pigtail Pasta", image: pastaPigtail },
        { name: "Snail Pasta", image: pastaSnail },
     
        { name: "Frilled Pasta", image: pastaFrilled },
        { name: "Squares Pasta", image: pastaSquares },
        { name: "Spindle Pasta", image: pastaSpindle },
        { name: "Hornlets Pasta", image: pastaHornlets },
        { name: "Elbow Macaroni", image: pastaElbow },
        { name: "Spaghetti", image: pastaSpaghetti },
        { name: "Sanremo Pasta", image: pastaSanremo },
        { name: "Fitttezta Pasta", image: pastaFitttezta },
        { name: "Gergely Pasta", image: pastaGergely },
      ],
    },
    dates: {
      title: "Dates",
      heroImg: "/images/dates.jpg",
      description: "Premium quality dates from the finest sources, offering natural sweetness and nutritional benefits.",
      products: [
        { name: "Rashodia Dates", image: datesRashodia },
        { name: "Sabbakah Dates", image: datesSabbakah },
        { name: "Nabtit Ali Dates", image: datesNabtit },
        { name: "Sukary Dates", image: datesSukary },
        { name: "Suqi Dates", image: datesSuqi },
        { name: "Ajwa Al Madina Dates", image: datesAjwa },
        { name: "Khalas Al Kharej Dates", image: datesKhalasKharej },
        { name: "Khalas Al Hasa Dates", image: datesKhalasHasa },
        { name: "Khalas Al Qasem Dates", image: datesKhalasQasem },
        { name: "Sirri Dates", image: datesSirri },
        { name: "Naboot Seif Dates", image: datesNaboot },
        { name: "Barhee Dates", image: datesBarhee },
      ],
    },
    sweets: {
      title: "Sweets & Confectionery",
      heroImg: "/images/sweets.jpg",
      description: "Delightful range of sweets and confectionery products that bring joy to every occasion.",
      products: [
        { name: "Lollipop", image: sweetsLollipop },
        { name: "Wafer", image: sweetsWafer },
        { name: "Assorted Chocolates", image: sweetsChocolates },
        { name: "Candy", image: sweetsCandy },
        { name: "Toffee", image: sweetsToffee },
        { name: "Bubble Gum", image: sweetsBubblegum },
      ],
    },
    bakery: {
      title: "Bakery Products",
      heroImg: "/images/bakery.jpg",
      description: "Fresh and delicious bakery products perfect for snacks, desserts, and special occasions.",
      products: [
        { name: "Cakes", image: bakeryCakes },
        { name: "Cupcakes", image: bakeryCupcakes },
        { name: "Cookies", image: bakeryCookies },
      ],
    },
    fruits: {
      title: "Fresh Fruits",
      heroImg: "/images/fruits.jpg",
      description: "Wide variety of fresh, high-quality fruits sourced from the best farms for maximum freshness and flavor.",
      products: [
        { name: "Durian", image: fruitDurian },
        { name: "Mango", image: fruitMango },
        { name: "Mangosteen", image: fruitMangosteen },
        { name: "Dragon Fruit", image: fruitDragon },
        { name: "Rambutan", image: fruitRambutan },
        { name: "Lychee", image: fruitLychee },
        { name: "Longan", image: fruitLongan },
        { name: "Jackfruit", image: fruitJackfruit },
     
        { name: "Guava", image: fruitGuava },
        { name: "Pomelo", image: fruitPomelo },
        { name: "Passion Fruit", image: fruitPassion },
        { name: "Coconut", image: fruitCoconut },
        { name: "Pineapple", image: fruitPineapple },
        { name: "Grapes", image: fruitGrapes },
        { name: "Lemon", image: fruitLemon },
        { name: "Banana", image: fruitBanana },
        { name: "Watermelon", image: fruitWatermelon },
        { name: "Apple", image: fruitApple },
        { name: "Orange", image: fruitOrange },
      ],
    },
    vegetables: {
      title: "Fresh Vegetables",
      heroImg: "/images/vegetables.jpg",
      description: "Fresh, crisp vegetables carefully selected for quality and taste, perfect for healthy cooking.",
      products: [
        { name: "Baby Corn", image: vegBabycorn },
        { name: "Asparagus", image: vegAsparagus },
        { name: "Okra", image: vegOkra },
        { name: "Fresh Peppercorns", image: vegPeppercorns },
        { name: "Green/Red Chilly", image: vegChilly },
   
        { name: "Yellow Turmeric", image: vegTurmeric },
        { name: "Galanga", image: vegGalanga },
  
        { name: "Green Papaya", image: vegPapaya },
        { name: "Shallot", image: vegShallot },
        { name: "Lime Leaves", image: vegLimeleaves },
        { name: "Winged Beans", image: vegWingedbeans },
        { name: "Peppermint", image: vegPeppermint },


        { name: "Round Eggplant", image: vegEggplant },
        { name: "Coriander", image: vegCoriander },
        { name: "Spring Onion", image: vegSpringonion },
  
      ],
    },
    "other-foods": {
      title: "Other Food Products",
      heroImg: "/images/other-foods.jpg",
      description: "Additional premium food products including red meat, organic foods, rice, and cooking oils.",
      products: [
        { name: "Red Meat", image: otherRedmeat },
        { name: "Organic Foods", image: otherOrganic },
        { name: "Premium Rice", image: otherRice },
        { name: "Sunflower Oil", image: sunflowerOil },
        { name: "Wheat Flour", image: wheatFlour },
      ],
    },
  };

  const data = productCategories[category];

  if (!data)
    return (
      <div className="category-notfound">
        <h2>Category Not Found</h2>
        <p>The product category you're looking for doesn't exist.</p>
      </div>
    );

  return (
    <>
    <ProductsHero/>


      {/* Products Section */}
      <section className="category-products">
{/* === Floating Decorative Blocks === */}
      {[...Array(8)].map((_, i) => (
        <div key={i} className={`gold-block block-${i + 1}`}></div>
      ))}
      {[...Array(10)].map((_, i) => (
        <div key={i} className={`small-circle circle-${i + 1}`}></div>
      ))}


        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2>OUR  <span style={{color:"gold",textTransform:"uppercase"}}> {data.title} Collection</span></h2>
          <p>Explore our wide range of premium quality products</p>
        </motion.div>

        <div className="product-grid">
          {data.products.map((item, index) => (
            <motion.div
              className="product-card"
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
  <img
  src={item.image}
  alt={item.name}
  className={`product-image ${
    ["beverages", "pasta", "dates" ].includes(category)
      ? "contain-image"
      : "fill-image"
  }`}
/>


              <h5>{item.name}</h5>
            </motion.div>
          ))}
        </div>
      </section>
        <ProductsSlider/>
  <CTASection/>

    </>
  );
};

export default ProductCategory;




import ShopHeader from "./components/layout/ShopHeader";
import HomeSection from "./components/home/HomeSection";
import ProductSection from "./components/products/ProductSection";
import ReviewSection from "./components/reviews/ReviewSection";
import Footer from "./components/layout/Footer";
import OrderInfo from "./components/order/OrderInfo";
import CartSummary from "./components/order/CartSummary";
import BakeryMenu from "./components/BakeryMenu";
import EventLab from "./practice/EventLab";

import WaterTracker from "./practice/WaterTracker";


import FAQ from "./practice/FAQ";

import StarRating from "./practice/StarRating";
import CakeBuilder from "./practice/CakeBuilder";
import CartBadge from "./practice/CartBadge";
import StepGoalTracker from "./practice/StepGoalTracker";
import EffectLab from "./practice/EffectLab";
import TabTitle from "./practice/TabTitle";
import BakeTimer from "./practice/BakeTimer";
import NoteBox from "./practice/NoteBox";
import BakeBoxV6 from "./practice/BakeBoxV6";
import CourseFinder from "./practice/CourseFinder";
import BakeryOrderManager from "./practice/BakeryOrderManager";
// import Broken from "./Broken";
function App() {
  return (
    <div>
      <ShopHeader />
      <HomeSection />
      <ProductSection />
      <BakeryMenu/>
      <ReviewSection />
      <OrderInfo />
      <CartSummary />
      <EventLab />
      <WaterTracker />
           <FAQ />
        <StarRating />
        <CakeBuilder />
        <CartBadge />
        <StepGoalTracker />
        <EffectLab />

      <TabTitle/>
            <BakeTimer/>
      <NoteBox />
      <BakeBoxV6/>
      <CourseFinder />
      <BakeryOrderManager />
      <Footer />
      {/* <Broken /> */}
    </div>
  );
}

export default App;












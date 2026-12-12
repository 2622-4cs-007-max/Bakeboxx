
import { useState } from "react";
import chocolateCake from "../assets/choco.jpg";
import vanillaCake from "../assets/vani.jpg";
import redVelvetCake from "../assets/red.jpg";
const sizes = [
  { id: 1, label: "1 pound", price: 1800 },
  { id: 2, label: "2 pounds", price: 3400 },
];

const flavours = ["Chocolate", "Vanilla", "Red velvet"];

function CakeBuilder() {
  const [sizeId, setSizeId] = useState(1);
  const [flavour, setFlavour] = useState("Chocolate");
  const [withMessage, setWithMessage] = useState(false);
  const [withCandles, setWithCandles] = useState(false);

  let sizePrice = 0;
  let sizeLabel = "";

  for (const size of sizes) {
    if (size.id === sizeId) {
      sizePrice = size.price;
      sizeLabel = size.label;
    }
  }

  let total = sizePrice;

  if (withMessage) total += 150;
  if (withCandles) total += 100;

  return (
    <section className="vb">
    <div className="cake-builder">

      <h2 className="cake-builder-title">
        Build Your Own Cake
      </h2>

      {/* Live Cake Preview */}
    <div className="cake-preview">
  <h3>Your Cake Preview</h3>

  <div className={`cake-photo-stage ${sizeId === 2 ? "big-cake" : ""}`}>

    <img
      key={flavour}
      src={
        flavour === "Chocolate"
          ? chocolateCake
          : flavour === "Vanilla"
          ? vanillaCake
          : redVelvetCake
      }
      alt={`${flavour} custom cake`}
      className="cake-photo"
    />

    {withCandles && (
      <div className="cake-candles-overlay">
        <span className="cake-candle"></span>
        <span className="cake-candle"></span>
        {sizeId === 2 && <span className="cake-candle"></span>}
      </div>
    )}

    {withMessage && (
      <div className="cake-message-overlay">
        Happy Birthday!
      </div>
    )}

  </div>

  <p className="preview-summary">
    {flavour} cake, {sizeLabel}
    {withMessage ? ", with message" : ""}
    {withCandles ? ", with candles" : ""}
  </p>
</div>

      {/* Size */}
      <h3>Choose Size</h3>

      {sizes.map((size) => (
        <button
          key={size.id}
          className={sizeId === size.id ? "chip on" : "chip"}
          onClick={() => setSizeId(size.id)}
        >
          {size.label}
        </button>
      ))}

      {/* Flavour */}
      <h3>Choose Flavour</h3>

      {flavours.map((item) => (
        <button
          key={item}
          className={flavour === item ? "chip on" : "chip"}
          onClick={() => setFlavour(item)}
        >
          {item}
        </button>
      ))}

      {/* Extras */}
      <h3>Extras</h3>

      <button onClick={() => setWithMessage(!withMessage)}>
        {withMessage ? "✓ " : ""}
        Message on cake (+ Rs 150)
      </button>

      <button onClick={() => setWithCandles(!withCandles)}>
        {withCandles ? "✓ " : ""}
        Candles (+ Rs 100)
      </button>

      {/* Total */}
      <h3 className="cake-total">Total: Rs {total}</h3>
      <p>{flavour} cake, {sizeLabel}.</p>

    </div>
    </section>
  );
}

export default CakeBuilder;

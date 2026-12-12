// Product photos for the fictional sample listings: original generated images, not real
// shop inventory. Static imports let the build check each file and size it.

import type { StaticImageData } from "next/image";
import cakePlate from "../../../public/products/cake-plate.webp";
import coffeeBox from "../../../public/products/coffee-box.webp";
import letterpressCard from "../../../public/products/letterpress-card.webp";
import numberBalloons from "../../../public/products/number-balloons.webp";
import pecanIceCream from "../../../public/products/pecan-ice-cream.webp";
import soyCandle from "../../../public/products/soy-candle.webp";

export type SamplePhoto = { src: StaticImageData; alt: string };

const card: SamplePhoto = { src: letterpressCard, alt: "Cream letterpress birthday card beside a kraft envelope" };
const candle: SamplePhoto = { src: soyCandle, alt: "Lit candle in an amber jar with a cut fig and a cedar sprig" };
const balloons: SamplePhoto = { src: numberBalloons, alt: "Gold foil balloons shaped like a 3 and a 0" };
const coffee: SamplePhoto = { src: coffeeBox, alt: "Kraft coffee box with a spout beside a stack of paper cups" };
const plate: SamplePhoto = { src: cakePlate, alt: "Speckled cream ceramic cake plate on a low foot" };
const iceCream: SamplePhoto = { src: pecanIceCream, alt: "Open quart of pecan ice cream with a wooden scoop" };

// Keyed by the sample add-on ids on the customer page and by the shop ids on the landing page.
export const samplePhotos: Record<string, SamplePhoto> = {
  "marigold-card": card,
  "cedar-candle": candle,
  "comet-balloons": balloons,
  "slow-tuesday-coffee": coffee,
  "sunday-clay-plate": plate,
  "tin-kettle-quart": iceCream,
  paper: card,
  candles: candle,
  balloons,
  coffee,
  ceramics: plate,
  creamery: iceCream,
};

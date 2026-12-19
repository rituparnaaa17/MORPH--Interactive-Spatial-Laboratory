import * as tf from "@tensorflow/tfjs";
import { load } from "@tensorflow-models/mobilenet";
let model;
export async function identify(image) {
  await tf.setBackend("cpu");
  model ??= await load({ version: 2, alpha: 0.5 });
  return model.classify(image, 3);
}

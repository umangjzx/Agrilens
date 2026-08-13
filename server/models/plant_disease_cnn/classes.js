/**
 * Class labels for models/plant_disease_cnn/model.onnx, in the exact index
 * order the model outputs. This ordering matches the canonical PlantVillage
 * dataset's alphabetical folder order (github.com/spMohanty/PlantVillage-Dataset)
 * — the near-universal convention for this dataset since ImageFolder-style
 * loaders sort class directories alphabetically. The checkpoint itself does
 * not embed a label list, so this mapping is inferred rather than verified
 * against the original training run.
 */
module.exports = [
  { crop: 'Apple', condition: 'Apple Scab', healthy: false, treatment: 'Apply a fungicide labeled for apple scab (e.g. captan or myclobutanil) starting at bud break, and rake up fallen leaves to reduce overwintering spores.' },
  { crop: 'Apple', condition: 'Black Rot', healthy: false, treatment: 'Prune out dead or cankered wood, remove mummified fruit, and apply a fungicide during the growing season.' },
  { crop: 'Apple', condition: 'Cedar Apple Rust', healthy: false, treatment: 'Apply a preventive fungicide in spring and remove nearby juniper/cedar hosts if possible, since the disease alternates between the two.' },
  { crop: 'Apple', condition: 'Healthy', healthy: true, treatment: 'No treatment needed. Maintain current care.' },
  { crop: 'Blueberry', condition: 'Healthy', healthy: true, treatment: 'No treatment needed. Maintain current care.' },
  { crop: 'Cherry', condition: 'Powdery Mildew', healthy: false, treatment: 'Improve airflow through pruning, avoid overhead watering, and apply a sulfur-based or other labeled fungicide.' },
  { crop: 'Cherry', condition: 'Healthy', healthy: true, treatment: 'No treatment needed. Maintain current care.' },
  { crop: 'Corn (Maize)', condition: 'Cercospora / Gray Leaf Spot', healthy: false, treatment: 'Rotate crops away from corn for a season, use resistant hybrids where possible, and apply a foliar fungicide if pressure is high.' },
  { crop: 'Corn (Maize)', condition: 'Common Rust', healthy: false, treatment: 'Most modern hybrids tolerate common rust well; apply a fungicide only if pustules are severe on the upper leaves before tasseling.' },
  { crop: 'Corn (Maize)', condition: 'Northern Leaf Blight', healthy: false, treatment: 'Rotate crops, till under infected residue, and apply a fungicide if lesions appear before tasseling.' },
  { crop: 'Corn (Maize)', condition: 'Healthy', healthy: true, treatment: 'No treatment needed. Maintain current care.' },
  { crop: 'Grape', condition: 'Black Rot', healthy: false, treatment: 'Remove mummified berries and infected canes, and apply a fungicide from bud break through veraison.' },
  { crop: 'Grape', condition: 'Esca (Black Measles)', healthy: false, treatment: 'No curative fungicide exists — remove and destroy infected wood, and avoid pruning wounds during wet weather.' },
  { crop: 'Grape', condition: 'Leaf Blight (Isariopsis Leaf Spot)', healthy: false, treatment: 'Improve canopy airflow via pruning and apply a labeled fungicide during humid periods.' },
  { crop: 'Grape', condition: 'Healthy', healthy: true, treatment: 'No treatment needed. Maintain current care.' },
  { crop: 'Orange', condition: 'Huanglongbing (Citrus Greening)', healthy: false, treatment: 'There is no cure — remove and destroy infected trees promptly to slow spread, and control the Asian citrus psyllid vector.' },
  { crop: 'Peach', condition: 'Bacterial Spot', healthy: false, treatment: 'Apply copper-based bactericide sprays during dormancy and early season, and plant resistant varieties where available.' },
  { crop: 'Peach', condition: 'Healthy', healthy: true, treatment: 'No treatment needed. Maintain current care.' },
  { crop: 'Pepper (Bell)', condition: 'Bacterial Spot', healthy: false, treatment: 'Use copper-based bactericides, avoid overhead irrigation, and rotate away from peppers/tomatoes for at least a year.' },
  { crop: 'Pepper (Bell)', condition: 'Healthy', healthy: true, treatment: 'No treatment needed. Maintain current care.' },
  { crop: 'Potato', condition: 'Early Blight', healthy: false, treatment: 'Apply a fungicide labeled for early blight, remove infected foliage, and avoid overhead watering.' },
  { crop: 'Potato', condition: 'Late Blight', healthy: false, treatment: 'Act quickly — apply a fungicide labeled for late blight and remove infected plants, since this disease can spread and destroy a crop within days.' },
  { crop: 'Potato', condition: 'Healthy', healthy: true, treatment: 'No treatment needed. Maintain current care.' },
  { crop: 'Raspberry', condition: 'Healthy', healthy: true, treatment: 'No treatment needed. Maintain current care.' },
  { crop: 'Soybean', condition: 'Healthy', healthy: true, treatment: 'No treatment needed. Maintain current care.' },
  { crop: 'Squash', condition: 'Powdery Mildew', healthy: false, treatment: 'Apply a sulfur or potassium-bicarbonate based fungicide and improve airflow between plants.' },
  { crop: 'Strawberry', condition: 'Leaf Scorch', healthy: false, treatment: 'Remove and destroy infected leaves after harvest, avoid overhead watering, and apply a labeled fungicide if pressure is high.' },
  { crop: 'Strawberry', condition: 'Healthy', healthy: true, treatment: 'No treatment needed. Maintain current care.' },
  { crop: 'Tomato', condition: 'Bacterial Spot', healthy: false, treatment: 'Use copper-based bactericides, avoid working with wet plants, and rotate away from tomatoes/peppers.' },
  { crop: 'Tomato', condition: 'Early Blight', healthy: false, treatment: 'Remove lower infected leaves, mulch to reduce soil splash, and apply a labeled fungicide.' },
  { crop: 'Tomato', condition: 'Late Blight', healthy: false, treatment: 'Act quickly — remove infected plants and apply a fungicide labeled for late blight before it spreads through the planting.' },
  { crop: 'Tomato', condition: 'Leaf Mold', healthy: false, treatment: 'Improve greenhouse/field ventilation, reduce humidity around foliage, and apply a labeled fungicide.' },
  { crop: 'Tomato', condition: 'Septoria Leaf Spot', healthy: false, treatment: 'Remove infected lower leaves, mulch to reduce soil splash, and apply a labeled fungicide.' },
  { crop: 'Tomato', condition: 'Spider Mites (Two-Spotted)', healthy: false, treatment: 'Spray with insecticidal soap or neem oil, and introduce predatory mites if the infestation is heavy.' },
  { crop: 'Tomato', condition: 'Target Spot', healthy: false, treatment: 'Improve airflow, avoid overhead watering, and apply a labeled fungicide.' },
  { crop: 'Tomato', condition: 'Tomato Yellow Leaf Curl Virus', healthy: false, treatment: 'No cure — remove infected plants and control whiteflies (the virus vector) to protect the rest of the crop.' },
  { crop: 'Tomato', condition: 'Tomato Mosaic Virus', healthy: false, treatment: 'No cure — remove and destroy infected plants, wash hands/tools between plants, and avoid tobacco products near plants (the virus can spread from tobacco).' },
  { crop: 'Tomato', condition: 'Healthy', healthy: true, treatment: 'No treatment needed. Maintain current care.' },
];

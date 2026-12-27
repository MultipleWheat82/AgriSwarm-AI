# Crop Recommendation Model Evaluation

## 1. Model Overview

- **Algorithm:** Random Forest Classifier
- **Number of estimators:** 200
- **Dataset size:** 2,200 samples
- **Number of crop classes:** 22
- **Training-test split:** 80:20
- **Cross-validation:** 5-fold

## 2. Test Performance

- **Test accuracy:** 99.55%
- **Correct predictions:** 438 out of 440
- **Incorrect predictions:** 2 out of 440

## 3. Cross-Validation Results

- **Mean accuracy:** 99.45%
- **Standard deviation:** 0.23%

The model achieved consistent results across the five cross-validation folds.

## 4. Misclassifications

Two incorrect predictions were observed:

1. Blackgram was classified as Maize.
2. Rice was classified as Jute.

## 5. Evaluation Visualization

The confusion matrix is saved at:

`backend/evaluation/confusion_matrix.png`

It displays the distribution of correct and incorrect predictions across all 22 crop classes.

## 6. Limitations

- Evaluation was performed on a split of the same dataset used for model development.
- High test accuracy does not establish real-world agricultural reliability.
- Independent dataset validation is still required.
- Model probability scores should not be interpreted as guaranteed crop suitability or cultivation success.

## 7. Conclusion

The Random Forest model demonstrated strong performance on the available crop recommendation dataset, achieving 99.55% test accuracy and 99.45% mean cross-validation accuracy.

Further validation using independent agricultural data is necessary before considering real-world deployment.

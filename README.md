# E-Commerce Product Rating Prediction

## Project Overview
This project analyzes e-commerce product data and builds a machine learning regression model to predict product ratings from product-related information.

## Project Description
The project uses a dataset containing product names, prices, stores, categories, ratings, rating counts, descriptions, image links, product links, and dates. The Jupyter Notebook performs data cleaning, exploratory analysis, feature preparation, outlier handling, scaling, and model training.

A `RandomForestRegressor` is used to predict `product_ratings`.

## Objectives
- Explore and understand e-commerce product data.
- Clean missing, duplicate, and inconsistent values.
- Convert price and review-count fields into numeric values.
- Prepare categorical and date-related features.
- Handle outliers and scale numeric features.
- Train a regression model to estimate product ratings.

## Technologies Used
- Python
- Jupyter Notebook
- Pandas
- NumPy
- SciPy
- Seaborn
- Scikit-learn

## Machine Learning Algorithm
**Random Forest Regression**

The notebook uses `RandomForestRegressor` from Scikit-learn. The target variable is `product_ratings`; the remaining prepared columns are used as input features. The notebook splits the data into training and testing sets using an 80:20 ratio and evaluates predictions using Mean Squared Error (MSE), Root Mean Squared Error (RMSE), and R-squared.

## Dataset Description
The original file is `Ecommerce Dataset v2.csv`.

- Rows: 4,201
- Columns: 10
- Fields: `product_name`, `product_price`, `product_image`, `product_link`, `product_store`, `product_category`, `product_ratings`, `rating_count`, `description`, and `date`.

The prepared spreadsheet is `preprocessed_data.xlsx` (Sheet1), containing 3,652 rows and 7 columns:
`product_name`, `product_price`, `product_store`, `product_category`, `product_ratings`, `rating_count`, and `date`.

## Installation Requirements
Python 3.10 or later is recommended. Install the packages listed in `requirements.txt`.

```bash
python -m venv venv
```

Activate the environment:

**Windows**
```bash
venv\Scripts\activate
```

**macOS/Linux**
```bash
source venv/bin/activate
```

Install dependencies:
```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

## Project Structure
```text
E-Commerce-Product-Rating-Prediction/
├── Ecommerce Dataset v2.csv
├── preprocessed_data.xlsx
├── e-commers.ipynb
├── README.md
└── requirements.txt
```

## Execution Instructions
1. Keep the notebook and dataset in the same project folder.
2. Open a terminal in that folder and start Jupyter:
   ```bash
   jupyter notebook
   ```
3. Open `e-commers.ipynb`.
4. Run the notebook cells from top to bottom.

**Important notebook checks before running:** the notebook currently reads `project1.csv`, while the uploaded raw dataset is named `Ecommerce Dataset v2.csv`. Update the `pd.read_csv(...)` filename to match. Also check the training section: the feature/target variables are created as lowercase `x` and `y`, but the split cell refers to uppercase `X` and `Y`. Make the names consistent before running the model. The notebook also contains preprocessing steps that should be reviewed to ensure they are appropriate for your data.

## Sample Prediction
The notebook trains a model and generates predictions for the test set using:

```python
y_pred = model.predict(x_test)
```

To predict a rating for a new product, create a one-row DataFrame with exactly the same feature columns and preprocessing used during training, then call:

```python
predicted_rating = model.predict(new_product_features)
print(predicted_rating[0])
```

A valid numeric sample prediction cannot be stated without running the trained notebook and preparing a new product row with the exact encoded feature columns.

## Evaluation
The notebook calculates:
- Mean Squared Error (MSE)
- Root Mean Squared Error (RMSE)
- R-squared score

## Future Improvements
- Fix and validate the notebook's dataset path and feature/target variable names.
- Use a reproducible preprocessing pipeline with `ColumnTransformer` and `Pipeline`.
- Avoid fitting encoders or scalers before the train/test split to prevent data leakage.
- Tune Random Forest hyperparameters with cross-validation.
- Compare Random Forest with other regression algorithms.
- Save the trained model and provide a reusable prediction script.
- Add visualizations and a clearer model-performance report.

import pandas as pd
import matplotlib.pyplot as plt

# Load your dataset
df = pd.read_csv('processed.cleveland.data', names=[...])  # Add column names

# Drop missing data
df_clean = df[['age', 'chol']].dropna()

# Boxplots
df_clean.boxplot(column=['age', 'chol'])
plt.title('Boxplot of Age and Cholesterol')
plt.show()

# Histograms
df_clean['age'].hist(bins=15)
plt.title('Histogram of Age')
plt.show()

df_clean['chol'].hist(bins=15)
plt.title('Histogram of Cholesterol')
plt.show()

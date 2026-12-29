# Titanic survival analysis

## Power BI Desktop reports

- **Titanic survival** · [Download the Power BI project](https://github.com/adityapawar441/Python-and-AI-Training/raw/refs/heads/main/PowerBI/Titanic.zip) · [Walkthrough and DAX](PowerBI/Titanic/Review.md)

Extract the entire ZIP, open the **.pbip** file in a current version of Power BI Desktop and choose **Home → Refresh**. Keep the Report and SemanticModel folders beside the project file. Each report has two pages, four slicers per page, DAX measures and an embedded Power Query snapshot. No external data credentials are required.

The projects have passed structural and data checks. Desktop rendering and execution of DAX still need to be verified in Power BI Desktop.

## Browser version

[**Open the interactive Titanic dashboard**](https://adityapawar441.github.io/Python-and-AI-Training/)

Use the five filters together to compare groups, switch between rates and counts, inspect passenger rows or export the selected records as CSV. The dashboard uses the same 891 records as the notebook. Open `docs/index.html` locally to use it offline. Run `python build_dashboard.py` after changing the input CSV to regenerate the browser data. The script verifies the original sample size and survival total.

[Open the executed notebook](Titanic.ipynb) · [Source dataset](https://github.com/mwaskom/seaborn-data/blob/master/titanic.csv)

Of 891 passengers in the sample, 342 survived (38.4%). Survival rates decreased from first to third class for both recorded sexes. The biggest gap between adjacent classes occurred at different points for each group.

![Survival by passenger class and sex. First class had the highest survival rate for each sex.](charts/class.png)

## Age and family

Children under 13 had the highest observed survival rate among passengers with known ages (58.0%). Age was missing for 177 passengers. The notebook shows their outcomes separately so that dropping them does not change the overall rate.

![Survival by age band, including the 177 passengers of unknown age](charts/age.png)

Passengers with recorded family aboard had higher survival rates within every class. The difference was largest in second class, where 63.8% of passengers with family survived compared with 34.6% of those without recorded family. These are observational comparisons.

## Run locally

Use Python 3.11–3.14. From the project folder, run the following in Windows PowerShell.

~~~powershell
python -m venv .venv
.\.venv\Scripts\python -m pip install -r requirements.txt
.\.venv\Scripts\python -m jupyter lab Titanic.ipynb
~~~

Choose **Restart Kernel and Run All Cells**. The notebook reads the bundled CSV and regenerates both charts. No API key or network access is required after setup.

## Data checks

The notebook checks the input dimensions, class labels, survival codes, family flags and group totals. It keeps repeated rows because the dataset lacks unique passenger IDs. See the notebook for denominators, missing values and limitations.

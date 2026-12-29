# Titanic | Power BI walkthrough

Open the PBIP file from the extracted folder in Power BI Desktop. Choose Home → Refresh, wait for the tables to load, then Save As a PBIX if needed. No web connection, credentials or local data path is needed for refresh.

## How to demonstrate the analysis

Source: the 891 rows of the Seaborn Titanic CSV bundled in this repository. The browser snapshot provides the same rows. I grouped age, fare and family size before loading. Sex, ticket class and port filter the passenger table independently.

1. Start with all filters clear. Check 891 passengers, 342 survivors and 38.4% survival.
2. Filter First and Female. Check 91 survivors among 94 passengers (96.8%). Reset with the slicer erasers.
3. On Evidence compare the two age rates. Removing the 177 missing ages would exclude a group with lower survival. Explain why missingness matters before drawing conclusions.
4. Select a port in the Survival ring chart or a class in the Evidence treemap to filter the other visuals. Select it again to clear the selection.

## Data model

- Ticket[ClassKey] (one) filters Passengers[ClassKey FK] (many).
- Demographics[SexKey] (one) filters Passengers[SexKey FK] (many).
- Embarkation[PortKey] (one) filters Passengers[PortKey FK] (many).

Power Query decodes an embedded, deflated JSON snapshot in each table and assigns explicit data types using en-US. This is a fixed snapshot. Refresh reads the bundled rows. To update them, regenerate the source data and rebuild the project.

## Measures and review notes

### Passenger count

Counts passenger records in the current filter context.

~~~dax
Passenger count = COUNTROWS(Passengers)
~~~

### Survivors

Survival is encoded as 1 or 0. Summing the flag counts survivors.

~~~dax
Survivors = SUM(Passengers[Survived])
~~~

### Survival rate

Dividing group totals keeps the denominator correct under filters and avoids averaging percentages.

~~~dax
Survival rate = DIVIDE([Survivors], [Passenger count])
~~~

### Mean ticket fare

Recorded fares may include shared tickets.

~~~dax
Mean ticket fare = AVERAGE(Passengers[Fare])
~~~

### Unknown ages

COUNT ignores blank ages.

~~~dax
Unknown ages = [Passenger count] - COUNT(Passengers[Age])
~~~

### Known age rate

Recompute survival using only passengers with a known age.

~~~dax
Known age rate = CALCULATE([Survival rate], KEEPFILTERS(Passengers[Age band] <> "Unknown"))
~~~

### Missing age rate

Compare missing-age records against known ages.

~~~dax
Missing age rate = CALCULATE([Survival rate], KEEPFILTERS(Passengers[Age band] = "Unknown"))
~~~

### Gap vs sample

Percentage-point difference from the whole sample, displayed as a percentage.

~~~dax
Gap vs sample = [Survival rate] - CALCULATE([Survival rate], REMOVEFILTERS())
~~~

## Audit files

SourceTables contains readable copies of the exact rows embedded in Power Query. Each CSV corresponds to a model table. The files are included for review and are not refresh dependencies. Editing a CSV does not change the embedded snapshot. To replace it manually in Desktop, choose Transform data and replace the Source step in the matching table with a CSV using the same header names and types.

The report files were generated programmatically. Structural checks covered Microsoft report schemas, model deserialization, links from visual fields to the model and data totals. The project still needs a Power BI Desktop refresh and visual review. The documented results are data checks and do not imply that DAX was executed here.

# Open Order Exception Tracker

An AI-assisted **Google Sheets + Google Apps Script** automation that audits a 60-PO open-order dataset and summarizes exceptions by vendor to speed up purchasing follow-up and root-cause tracking.

## Live Demo Sheet
- [Open Order Exception Tracker (Google Sheets)](https://docs.google.com/spreadsheets/d/1Jc4X_ijOxV9oj5qdiM2tI4jngz8g8TDg5Q-PPDaZ3qQ/edit?usp=sharing) — View-only sheet showing the flagged PO rows and automated `Vendor Summary` tab.

## What It Does
- **Flags 4 exception types** on each purchase order:
  - **Past Due:** No ship date and expected ship date is before today
  - **Unconfirmed:** Missing confirmed quantity or confirmed price
  - **Qty Mismatch:** Ordered quantity does not match confirmed quantity
  - **Price Mismatch:** PO price does not match confirmed price
- **Highlights problem rows** in light red and adds an `Issue Summary` column.
- **Generates a `Vendor Summary` tab** counting total POs and exceptions by vendor (ready for PivotTable reporting).

## Files in This Repo
- `Code.gs` – Google Apps Script automation (`flagOpenOrderIssues()`)
- `practice_purchase_orders.csv` – Sample 60-row purchase order dataset

## How to Run It
1. Upload `practice_purchase_orders.csv` to Google Drive and open it in **Google Sheets**.
2. Go to **Extensions → Apps Script**.
3. Paste the contents of `Code.gs`, save (`Cmd + S` / `Ctrl + S`), and click **Run**.
4. Approve permissions on the first run and return to the Sheet to view the flagged rows and `Vendor Summary` tab.

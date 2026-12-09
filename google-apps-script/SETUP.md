# Order log in Google Sheets (free, about 10 minutes)

Every order sent from the website is also added to a Google Sheet, so you have
one place to see new orders, what to deliver today, and money still to collect.
You do this once. It needs a Google account, so it has to be done by you or the
shop owner.

## 1. Create the sheet and add the script

1. Go to [sheets.new](https://sheets.new) and name the file **Om Fruits Orders**.
2. Open **Extensions → Apps Script**.
3. Delete the sample code, paste everything from `Code.gs`, and click **Save**.

## 2. Run the setup once

1. In the Apps Script toolbar, choose the function **setup** and click **Run**.
2. Google asks for permission. Click **Review permissions**, choose your account,
   then **Advanced → Go to project (unsafe) → Allow**. This warning appears
   because it's your own script that Google hasn't reviewed. It is safe.
3. Go back to the sheet. You now have two tabs, **Orders** and **Summary**, and a
   new **Om Fruits** menu.

**Error "Cannot read properties of null" or "No sheet found"?** The script isn't
attached to the sheet (it was made on script.google.com). Copy the sheet's ID from
its address bar, `https://docs.google.com/spreadsheets/d/`**`ID`**`/edit`, put it
in `var SHEET_ID = "…";` at the top of the script, save, and run **setup** again.
The **Om Fruits** menu only appears when the script is opened from inside the sheet.

## 3. Publish it so the website can send orders

1. Click **Deploy → New deployment**.
2. Click the gear icon and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
3. Click **Deploy**. Copy the **Web app URL**. It ends in `/exec`.
4. Open that URL in your browser. You should see
   `{"status":"ok","message":"Om Fruits order log is running."}`. That means it works.

## 4. Tell the website the URL

Put the URL in `orderSheetUrl` in `src/config/site.ts`, then push to GitHub so
Vercel redeploys. (Or set `NEXT_PUBLIC_ORDER_SHEET_URL` in Vercel → Settings →
Environment Variables and redeploy. That overrides `site.ts`.)

Place a test order on the website. A new row should appear at the top of **Orders**
within a few seconds.

## Using the sheet every day

**Orders tab**

- The newest order is always on the first row.
- **Status** is a dropdown: New → Confirmed → Packed → Out for delivery →
  Delivered (or Cancelled). The whole row changes colour.
- **Paid** is a dropdown: No or Yes. A delivered order that is still unpaid shows
  in red.
- The **Order ID** (for example `OM-0912-K4TX`) is the same one shown in the
  customer's WhatsApp message, so you can match them easily.
- To update several orders at once, select the rows and use the **Om Fruits**
  menu: *Mark selected orders Delivered + Paid* or *Out for delivery*.

**Summary tab** (updates by itself)

- Orders received today and sales today
- New orders waiting for you
- Orders to deliver today
- Delivered but not paid yet, and the money still to collect
- Orders by status
- Orders and sales for each of the last 7 days

Cancelled orders are left out of all sales numbers.

## Spam protection built in

- A hidden "honeypot" field: bots that fill it are ignored.
- One order per phone number per minute, and at most 30 orders per minute overall.
- Basic checks on the order ID, phone, total and pincode (the pincode is optional).
- Text starting with `=`, `+`, `-` or `@` is stored as plain text, so nobody can
  inject spreadsheet formulas.
- An order ID that is already in the sheet is ignored, so nothing is logged twice.

## Checking prices

Customers can edit the WhatsApp message before sending it. The sheet row is
written by the website with the real prices, so if a WhatsApp total looks wrong,
compare it with the sheet row that has the same Order ID.

## Good to know

- If an order lands in WhatsApp but not in the sheet, the order still works. The
  sheet is a record, not the order itself. Check that the URL on Vercel is correct
  and that the deployment is set to **Anyone**.
- Prices and customer details are sent to your own Google account only.
- If you edit `Code.gs` later, use **Deploy → Manage deployments → Edit →
  Version: New version**. This keeps the same URL, so Vercel needs no change.
- Run **Om Fruits → Set up or repair this sheet** any time the layout looks off.
  It never deletes orders.

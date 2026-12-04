# Screenshot shot list: Microsoft Sentinel and Defender pages

Every `<Shot file="..."/>` slot in `src/content/docs/siem/*.mdx` is listed here. A slot with no PNG renders as a plain "What you should see" note, so the site never ships a broken image. To fill a slot, save the redacted PNG as `public/img/siem/<filename>`: no page edit is needed, the next build shows it.

## Rules for every shot

- **Capture:** Chrome, signed in to the tenant, window about 1600 to 1850 px wide. Crop below the browser toolbar so the address bar never shows (it carries tenant ids). PNG.
- **Redact (solid box, not blur) on every shot:** the user avatar and account menu (top right); tenant id, subscription id and name, workspace id (GUID), resource ids, correlation and deployment ids; any email address or UPN; any API key (masked dots are fine, never a revealed key); device names, user names, IPs of our own machines, mail subjects. Workspace and resource group **names** are fine only if generic; otherwise redact them too.
- **Never:** a revealed key, the address bar, a notification panel with tenant content, a customer's data.
- **URL placeholders:** `<subscription>`, `<rg>`, `<workspace>`. Defender portal URLs marked "verify" were not confirmed; navigate by the menu path and keep whichever URL the portal lands on.

## Shots

### sentinel-01-workspace-name.png
- Page: `siem/sentinel.mdx`, step 1
- URL: `https://portal.azure.com/#browse/Microsoft.OperationalInsights%2Fworkspaces`
- First: search bar, type `Log Analytics workspaces`, open it.
- Visible: the list with **Name** and **Resource group** columns, the Sentinel workspace row (highlight it).
- Redact: subscription column values, avatar, any other tenant's workspaces you do not want shown.

### sentinel-02-deploy-form.png
- Page: `siem/sentinel.mdx`, step 3
- URL: `https://portal.azure.com/#create/Microsoft.Template/uri/https%3A%2F%2Fraw.githubusercontent.com%2Fpduggusa%2Fdugganusa-sentinel%2Fmain%2FSolution%2FData%2520Connectors%2Fdugganusa-taxii-connector.json`
- First: pick Subscription and Resource group `<rg>`, type Workspace Name `<workspace>`, paste the key (stays masked), Polling Frequency `OnceADay`, leave Import From.
- Visible: the whole Basics tab with all seven fields filled, key masked as dots, the **Review + create** button.
- Redact: subscription name/id, avatar. Do NOT click the eye icon on the key field.

### sentinel-03-review-create.png
- Page: `siem/sentinel.mdx`, step 4
- URL: same as sentinel-02, after **Review + create**
- First: select **Review + create**, wait for validation.
- Visible: green **Validation Passed** banner, the summary, the **Create** button.
- Redact: subscription, avatar.
- Do not select Create in a workspace that already has the connector unless you want sentinel-08.

### sentinel-04-deployment-complete.png
- Page: `siem/sentinel.mdx`, step 4
- URL: `https://portal.azure.com/#view/HubsExtension/DeploymentDetailsBlade/...` (the page Azure opens after Create; or `<rg>` > Deployments > the newest deployment)
- First: select **Create**, wait.
- Visible: **Your deployment is complete**, deployment details expanded with 4 resources (1 dataConnectors, 3 savedSearches) all **OK**.
- Redact: subscription, correlation id, deployment name if it contains ids, start time is fine, avatar.
- Note: needs a workspace without an existing DugganUSA TAXII connection (a test workspace), otherwise you get sentinel-08 instead.

### sentinel-05-verify-kql.png
- Page: `siem/sentinel.mdx`, step 5
- URL: `https://security.microsoft.com/v2/advanced-hunting`
- First: new query tab, Query mode, paste: `ThreatIntelIndicators | where SourceSystem has "DugganUSA" | summarize count() by tostring(split(ObservableKey, ':')[0])`, Run query.
- Visible: the query in the editor and the results grid with type rows and counts.
- Redact: avatar, left-nav badge counts if they reveal alerts.

### sentinel-06-hunting-queries.png
- Page: `siem/sentinel.mdx`, step 5
- URL: Defender portal > Microsoft Sentinel > Threat management > Hunting (verify URL)
- First: search `DugganUSA` in the queries list.
- Visible: the three DugganUSA queries (What arrived, IOC match, New C2).
- Redact: avatar, workspace selector if it shows an id.

### sentinel-07-error-resourcenotfound.png
- Page: `siem/sentinel.mdx`, Troubleshooting (slot not yet placed: optional, add if useful)
- URL: the deploy form, Workspace Name set to `DugganUSA` (a non-existent name), Review + create, Create.
- Visible: the failed deployment with `ResourceNotFound` on `Microsoft.OperationalInsights/workspaces/DugganUSA`.
- Redact: subscription, correlation id, resource id path segments containing the subscription GUID.

### sentinel-08-error-duplicate-connector.png
- Page: `siem/sentinel.mdx`, Troubleshooting (slot not yet placed: optional)
- URL: the deploy form against a workspace that already has the DugganUSA connector.
- Visible: the error text `There are two connectors with different names and the same kind and context ID.`
- Redact: subscription, correlation id, workspace id.

### contenthub-01-search-install.png
- Page: `siem/sentinel-content-hub.mdx`, step 1
- URL: Defender portal > Microsoft Sentinel > Content management > Content hub (verify URL)
- First: search `DugganUSA`, select the solution.
- Visible: the DugganUSA Threat Intelligence solution row, provider DugganUSA, details pane with **Install**.
- **Blocked until the solution is listed** in the public Content hub. Do not capture a sideloaded copy and present it as the listing.

### contenthub-02-data-connectors-classic.png
- Page: `siem/sentinel-content-hub.mdx`, step 2
- Source: already captured as `scratchpad/shots/defender-sentinel-data-connectors.png` (1835x828). Redact and copy it to this filename.
- URL: Defender portal > Microsoft Sentinel > Configuration > Data connectors (verify URL)
- Visible: the **Connectors is moving to Data & connectors** banner with **Try the new connectors page**, the connector list with **DugganUSA Th...** by DugganUSA on top.
- Redact: avatar (top right), notification badge count, connector counts if you prefer.

### contenthub-03-data-connectors-new.png
- Page: `siem/sentinel-content-hub.mdx`, step 2
- URL: from contenthub-02, select **Try the new connectors page**; keep the URL it lands on.
- First: search `DugganUSA`.
- Visible: the DugganUSA Threat Intelligence (via TAXII) connector by DugganUSA on the new Data & connectors page.
- Redact: avatar, workspace ids.

### contenthub-04-connector-page.png
- Page: `siem/sentinel-content-hub.mdx`, step 3
- URL: from contenthub-02 or -03, select the DugganUSA connector, **Open connector page**.
- Visible: description, connection status, **Deploy to Azure** button and the manual TAXII values.
- Redact: avatar, workspace id, any key (there should be none).

### contenthub-05-workbook.png
- Page: `siem/sentinel-content-hub.mdx`, step 5
- URL: Defender portal > Microsoft Sentinel > Threat management > Workbooks > Templates > DugganUSA Threat Intelligence > View template.
- Visible: parameters row, the four tiles, active indicators by type, top of the arrivals chart.
- Redact: avatar and top bar (crop below it). Captured 2026-12-04 from the install test in dugganusa-logs (dark theme; the same image is the Content hub dark preview).

### defender-01-advanced-hunting.png
- Page: `siem/defender-xdr.mdx`, Part 1
- URL: `https://security.microsoft.com/v2/advanced-hunting`
- First: new tab, Query mode, paste the **IP connections** query from the page, time range Last 24 hours.
- Visible: the query in the editor, time range, **Run query** button. Before running is fine.
- Redact: avatar, saved-query names that reveal internal projects.

### defender-02-hunting-results.png
- Page: `siem/defender-xdr.mdx`, Part 1
- URL: `https://security.microsoft.com/v2/advanced-hunting`
- First: paste and run the **Feed health** query from the page.
- Visible: result rows per indicator type with Active, ActiveAtFloor, MedianConfidence, LastTaxiiWrite, HoursSinceLastTaxiiWrite.
- Redact: avatar. The Sources column shows our friendly name: fine.

### defender-03-create-detection-menu.png
- Page: `siem/defender-xdr.mdx`, Part 2 step 2
- URL: `https://security.microsoft.com/v2/advanced-hunting`
- First: run the IP connections query, open **Manage rules**.
- Visible: the menu open with **Create custom detection** (note the exact label shown; tell the writer if it differs).
- Redact: avatar, any result rows (device names, IPs).

### defender-04-detection-general.png
- Page: `siem/defender-xdr.mdx`, Part 2 step 3
- URL: wizard from defender-03
- First: fill General details with the IP rule values from the table on the page.
- Visible: all General details fields filled.
- Redact: avatar. Cancel the wizard afterward unless you mean to create the rule.
- Tell the writer if any field label differs from the page.

### defender-05-detection-summary.png
- Page: `siem/defender-xdr.mdx`, Part 2 step 7
- URL: same wizard, Summary step
- Visible: name, Every hour, entities Device and IP, no automated actions, **Create** button.
- Redact: avatar.

### defender-06-detection-rules-list.png
- Page: `siem/defender-xdr.mdx`, Part 2 expected result
- URL: Defender portal > Investigation & response > Hunting > Custom detection rules (verify URL)
- Visible: the DugganUSA rules, Enabled, Every hour, Last run.
- Redact: avatar, other rules' names if internal, created-by email.
- Needs the rules to exist: capture only after Patrick decides to create them in our tenant.

### defender-07-advanced-features.png
- Page: `siem/defender-xdr.mdx`, Part 3
- URL: Defender portal > Setup & configuration (or System) > Settings > Endpoints > Advanced features (verify URL)
- Visible: **Custom network indicators** and **Allow or block file** toggles On.
- Redact: avatar. Do not change any setting just for the shot; if they are off in our tenant, skip and tell the writer.
- Needs MDE licensing in the tenant; if the page is unavailable, skip.

### intel-01-explorer-source-filter.png
- Page: `siem/defender-threat-intelligence.mdx`, Intel explorer
- URL: Defender portal > Threat intelligence > Intel explorer (verify URL)
- First: Indicators tab, Add filter > Source > the DugganUSA source (ours is `DugganUSA-Threat-Intelligence`), Apply.
- Visible: the grid with Value, Indicator type, Source, Tags, Confidence, Valid from/until; the Source filter chip.
- Redact: avatar. Indicator values are public feed data: fine.

### intel-02-indicator-details.png
- Page: `siem/defender-threat-intelligence.mdx`, look up a value
- URL: same as intel-01
- First: search `101.36.104.239` (a known-held indicator), open the DugganUSA row.
- Visible: details pane with pattern, confidence, valid until, tags, description.
- Redact: avatar, created-by fields if they show a UPN.
- Note: if the same IP also shows as a domain-name indicator (known defect), pick the ipv4-addr row.

### intel-03-advanced-hunting-count.png
- Page: `siem/defender-threat-intelligence.mdx`, advanced hunting
- Can reuse sentinel-05 (same query). Copy the same PNG to this filename.

### intel-04-ingestion-rule.png
- Page: `siem/defender-threat-intelligence.mdx`, ingestion rules
- URL: Intel explorer > Ingestion rules > Add new rule
- First: name `DugganUSA - tag source`, condition Source equals the DugganUSA source, action Add tags `dugganusa`.
- Visible: the filled editor. Cancel instead of Save unless Patrick wants the rule.
- Redact: avatar.

### intel-05-workbook.png
- Page: `siem/defender-threat-intelligence.mdx`, workbooks
- URL: Defender portal > Microsoft Sentinel > Threat management > Workbooks > Templates > Threat Intelligence (verify URL)
- Visible: Microsoft's Threat Intelligence workbook rendering, with DugganUSA included in its source data.
- Redact: avatar, workspace id, subscription.
- Tell the writer whether the workbook has a source filter; the page says "where it offers a source filter".

### move-01-sentinel-menu.png
- Page: `siem/sentinel-to-defender-portal.mdx`, where did my stuff go
- URL: `https://security.microsoft.com` (home)
- First: expand **Microsoft Sentinel** in the left menu; also expand **Threat intelligence** and **Investigation & response**.
- Visible: the left menu with the Microsoft Sentinel section open, Intel explorer and Advanced hunting entries.
- Redact: avatar, tenant name if shown.

### move-02-feed-health.png
- Page: `siem/sentinel-to-defender-portal.mdx`, three things to check
- Can reuse defender-02-hunting-results.png (same feed-health query) once it exists: copy the PNG to this filename.
- Visible: feed-health results with HoursSinceLastTaxiiWrite under 48.
- Redact: avatar.

### enrich-01-deploy-form.png
- Page: `siem/enrich-incidents.mdx`, step 2
- URL: the Deploy to Azure button on that page (Custom deployment form)
- First: pick the Sentinel resource group, type the Key Vault name, leave the DugganUSAKey field EMPTY, Mode `tag-only`. Do not select Create.
- Visible: the Basics form with those fields.
- Redact: avatar, subscription name and id, resource group and vault names if not generic.

### enrich-02-incident-comment.png
- Page: `siem/enrich-incidents.mdx`, step 4
- URL: Defender portal > Investigation & response > Incidents & alerts > Incidents > an incident the playbook enriched
- First: open the incident's comments / activity log so the DUSA enrichment table is fully visible, with the DUSA: tags in view.
- Visible: the comment table (Indicator, Verdict, Confidence, Family / actor, Lanes, Neighbors, Seen) and the tags.
- Redact: avatar, incident id, any internal IPs, device or user names, mail subjects. Public indicator values from a test incident are fine.

### busy-01-incident-filter.png
- Page: `siem/defender-for-busy-people.mdx`, screen 1
- URL: Defender portal > Investigation & response > Incidents & alerts > Incidents, Filter > Tags = DUSA:observed, DUSA:curated, saved filter set "My morning list".
- Redact: avatar and top bar, tenant name, any customer-identifying entity names.

### busy-02-workbook-scoreboard.png
- Page: `siem/defender-for-busy-people.mdx`, screen 2
- Same view as contenthub-05-workbook.png; reuse it if nothing changed.

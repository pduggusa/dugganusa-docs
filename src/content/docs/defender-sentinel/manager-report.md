---
title: A report for your managers
description: One page for a manager or VP, built from your own Microsoft cases. Three editions - Sentinel, Defender XDR, and the one for small teams with no Sentinel and no spare money.
sidebar:
  order: 5.6
---

Your manager does not want the case queue. They want to know three things: are we busy, are we keeping up, and is anything bad still open?

You already have the answers. They are in your own closed cases. This puts them on one page. Nothing is sent to DugganUSA, and you do not need to be a customer.

## Pick your edition

| You have | Use | What your manager gets |
|---|---|---|
| Microsoft Sentinel | [The Sentinel edition](#the-sentinel-edition) | Everything: 90 days, speed, what was real, and where the hours went |
| Defender XDR, no Sentinel | [The Defender XDR edition](#the-defender-xdr-edition) | Cases from a file you export, plus a weekly count of alerts |
| Defender for Business and a small budget | [The shoestring edition](#the-shoestring-edition) | A monthly page Microsoft already makes for you, and five numbers |

## The Sentinel edition

### What you need

- Microsoft Sentinel, with some cases in it.
- Power BI. The browser version is enough for the short route below.
- Rights on the Log Analytics workspace: **Log Analytics Contributor** for the short route, or **Log Analytics Reader** if you use Power BI Desktop.

### Build it

1. In the Azure portal, open your Log Analytics workspace and choose **Logs**.
2. Paste this query and press **Run**. You get one row per week for the last 90 days.

```kql
SecurityIncident
| where TimeGenerated > ago(90d)
| summarize arg_max(LastModifiedTime, *) by IncidentNumber
| where not(Labels has "DUSA-test")
| extend Week = startofweek(CreatedTime)
| extend HoursToClose = iff(Status == "Closed", datetime_diff('minute', ClosedTime, CreatedTime) / 60.0, real(null))
| summarize Opened = count(), Closed = countif(Status == "Closed"), StillOpen = countif(Status != "Closed"),
    RealAttacks = countif(Classification == "TruePositive"), Expected = countif(Classification == "BenignPositive"),
    FalseAlarms = countif(Classification == "FalsePositive"), NotDecided = countif(Status == "Closed" and Classification in ("Undetermined", "")),
    HighOpen = countif(Status != "Closed" and Severity == "High"), MedianHoursToClose = round(percentile(HoursToClose, 50), 1),
    SeenByDugganUSA = countif(Labels has "DUSA:")
  by Week
| order by Week asc
```

3. Choose **Export**, then **Power BI (new Dataset)**. If you work in Power BI Desktop, choose **Power BI (as an M query)** instead and open the file it gives you.
4. In Power BI, make a report from that dataset and add the six tiles below.

Microsoft's own guide, with the permissions and how to refresh it on a schedule: [Log Analytics with Power BI](https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-powerbi).

### The six tiles

| Tile | Column | What it tells them |
|---|---|---|
| Cases opened, by week | `Opened` | How busy it was |
| Still open | `StillOpen` | Whether the team is keeping up |
| High severity still open | `HighOpen` | The one to ask about first |
| Half of cases closed within | `MedianHoursToClose` | Speed, in hours |
| Real attacks | `RealAttacks` | What the team found |
| False alarms | `FalseAlarms` | Time lost, and which rules to tune |

Put **High severity still open** at the top left. Zero is the answer everyone wants, and it should be the easiest thing to see.

### The question that matters: where should your people spend their time?

This looks back at cases your team already closed and splits them into two piles: routine ones an AI could have drafted for a person to confirm, and ones that needed a person from the start.

```kql
let MinutesPerCase = 15;   // your number: how long one routine case takes a person
SecurityIncident
| where TimeGenerated > ago(90d)
| summarize arg_max(LastModifiedTime, *) by IncidentNumber
| where Status == "Closed" and not(Labels has "DUSA-test")
| extend Routine = Severity in ("Low", "Informational")
    and (Classification in ("BenignPositive", "FalsePositive") or ClassificationComment has_any ("blocked", "refused", "nothing to do"))
| summarize Cases = count(), Examples = make_set(Title, 5) by Pile = iff(Routine, "Routine: AI could draft, a person confirms", "Needs a person")
| extend PeopleHours = round(Cases * MinutesPerCase / 60.0, 1)
```

Set `MinutesPerCase` to your own number. Ask your team, or time five of them. Ours is a placeholder, not a measurement.

Then say it in one sentence:

> "AI could have drafted **[routine cases]** of last quarter's cases in seconds each. That is about **[people hours]** hours back, for **[name the real work]**."

Fill the last blank with real work: the open high-severity case, the rule that keeps raising false alarms, the phishing practice nobody got to. That part is the point. Hours saved with nowhere to go are not worth much.

On our own queue, 34 of 113 closed cases were routine: about 8.5 hours at 15 minutes each. The other 79 stayed with a person.

Three things to know before you quote it:

- **Draft, not decide.** Our AI Pack writes a comment. It never closes a case, so someone still reads it.
- **It leans cautious.** A case nobody labelled goes in the "needs a person" pile.
- **It is an estimate.** It shows which cases looked routine once they were closed. To see how a model does before anyone knows the answer, [hold your own AI tryout](/defender-sentinel/ai-tryout/).

## The Defender XDR edition

No Sentinel, no problem. Defender keeps its own case list, and you can take it with you.

1. In the [Defender portal](https://security.microsoft.com), open **Incidents**. Set the time range to 30 days. It shows one week until you change it.
2. Choose **Customize columns** and add status, severity and classification if they are offered.
3. Choose **Export**. You get a CSV file of what is on the list, up to 10,000 rows.
4. In Power BI, get data from that file and build the tiles above. Excel works too.

Microsoft is moving this screen to a new "incident cases" view, now in preview. We have checked the steps against Microsoft's page for the older list, not the new one.

Want the trend line as well? In **Advanced hunting**, run this. It counts alerts by week for the 30 days Defender keeps by default:

```kql
AlertInfo
| where Timestamp > ago(30d)
| summarize Alerts = dcount(AlertId), High = dcountif(AlertId, Severity == "High"), Tools = make_set(DetectionSource, 8) by Week = startofweek(Timestamp)
| order by Week asc
```

Alerts are not cases. One bad afternoon can raise fifty alerts and a single case, so never put the two on the same line of a chart.

Microsoft: [the incident list and its export button](https://learn.microsoft.com/en-us/defender-xdr/incident-queue), [advanced hunting](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview).

## The shoestring edition

For the one-person IT department, the school, the clinic, the shop with twelve laptops. You have Defender for Business, no analyst and no reporting budget. You can still walk in with a page.

**Microsoft already makes most of it.** In the Defender portal, open **Reports**, then **Endpoints**, then **Monthly Security Summary** (in preview). Start there.

Then write five numbers on it by hand. Ten minutes, once a month:

| Write down | Where to look |
|---|---|
| Cases this month | **Incidents** |
| Still open | The same list, filtered to open |
| High severity still open | The same list, filtered to High |
| Computers that need an update | **Reports > Endpoints > Vulnerable devices** |
| Computers not checking in | **Reports > Endpoints > Device health** |

Finish with one line: "The one thing I need from you is ______." A new laptop, an hour of everyone's time, a yes. That line is why you are doing this.

Last month's page is your trend line. Keep them in a folder.

Microsoft: [reports in Defender for Business](https://learn.microsoft.com/en-us/defender-business/mdb-reports).

## Be straight with them

- **Show the undecided ones too** (`NotDecided` in the Sentinel edition). Those are cases closed without saying what they were. If that number is large, the others are weaker than they look.
- **"Real attacks" includes ones that were blocked.** Say so on the page. Blocked is good news.
- **Cases that close themselves make the team look faster.** Leave them out if your manager is judging people by this number.
- **Do not set a closing quota.** People will close cases to hit it. Ask what is still open and why.

## What ours looked like

We ran this on our own queue on December 16, 2026. These are small numbers from a two-person company, and some of these cases closed themselves.

| Week starting | Opened | Still open | High still open | Half closed within |
|---|---|---|---|---|
| December 6 | 57 | 0 | 0 | 24.5 hours |
| December 13 (so far) | 59 | 4 | 0 | 2.1 hours |

In those two weeks, 37 of 112 closed cases had no decision written down. That is a third, and it is our number to fix.

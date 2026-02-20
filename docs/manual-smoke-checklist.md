# Manual Smoke Checklist

Run this checklist before merging roadmap milestone tasks.

## Core Cookie Flows
- [ ] Side panel opens from extension action.
- [ ] Current Domain and All Domains tabs load cookies.
- [ ] Search filters results correctly in both views.
- [ ] Add/Edit/Delete cookie works.
- [ ] Import/export clipboard flows work.
- [ ] Bulk delete actions execute and refresh data.
- [ ] Switching browser tabs refreshes panel data.

## Storage Bridge Foundation (Milestone 1)
- [ ] On a regular HTTPS page, content script responds to storage ping.
- [ ] localStorage read returns keys from active tab origin.
- [ ] sessionStorage read returns keys from active tab origin.
- [ ] Storage bridge handles missing receiver by injection fallback.
- [ ] Restricted pages (`chrome://` etc.) fail with a clear, non-crashing error path.

## Build Quality
- [ ] `npm run lint`
- [ ] `npm run test`
- [ ] `npm run build`

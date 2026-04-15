# Objective
Implement all 12 improvement items from the user request.

# Tasks

### T001: CSS/UI fixes — quick wins
- Blocked By: []
- Details:
  - Item 2: colored-bg buttons → white text in light mode
  - Item 3: light-mode primary color slightly brighter
  - Item 5: tooltip z-index + light mode contrast
  - Item 11: dark theme text contrast improvements
  - Files: index.css

### T002: FAQ on landing page
- Blocked By: []
- Details:
  - Item 10: restore and significantly expand FAQ on LandingPage
  - Files: LandingPage.tsx

### T003: Notification cache bug fix
- Blocked By: []
- Details:
  - Item 8: include userId in React Query keys so cache doesn't bleed between accounts
  - Files: AppHeader.tsx

### T004: Unpublished site redirect
- Blocked By: []
- Details:
  - Item 4: PreviewPage — when site.status !== PUBLISHED, show "site unavailable" page
  - Files: PreviewPage.tsx, App.tsx (maybe new SiteOfflinePage)

### T005: Admin — dump status reasons
- Blocked By: []
- Details:
  - Item 9: add predefined reasons list in admin panel DB lock UI
  - Show reason selector, change per-user or all-user
  - Files: AdminPage.tsx, admin.ts (minor)

### T006: Avatar crop
- Blocked By: []
- Details:
  - Item 1: crop UI after selecting photo, canvas-based, upload cropped
  - Files: ProfilePage.tsx (install react-image-crop)

### T007: Site freeze + moderator panel + notifications
- Blocked By: [T005]
- Details:
  - Item 7: moderator can freeze/unfreeze sites (not just DB), with reason
  - Add site freeze status to sites table; moderator panel shows freeze reason
  - Notification types: news/system/moderation; email toggle in settings
  - Moderator chat (basic inbox between mod and user)
  - Files: admin.ts, sites.ts, AdminPage.tsx, DB schema

### T008: Docs + Privacy updates
- Blocked By: []
- Details:
  - Item 6: update PrivacyPage with moderation policies, reasons for account actions
  - Item 12: update DocsPage with new roles, notification system, moderation
  - Files: PrivacyPage.tsx, DocsPage.tsx

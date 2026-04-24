# Moto Buddy — Screen Map

One row per screen. Groups match the 10 feature groups on `00-OVERVIEW-MAP.png`.

All PNG paths are relative to `C:\Users\toshe\Downloads\MotoBuddy\Figma file\`. Files listed as *(from canvas)* exist only as sub-frames inside a multi-frame overview PNG — the overview is noted in the same row.

---

## 1. Auth (yellow group)

| Screen | Group | PNG File | Route | Description |
|---|---|---|---|---|
| Splash | Auth | `Splash.png` | `/` | Brand logo splash, auto-advances to onboarding |
| Onboarding | Auth | `Onboarding.png` | `/onboarding` | 2–3 intro slides with CTA to sign up / sign in |
| Sign Up | Auth | `Sign up.png` | `/sign-up` | Name / phone / email / password form |
| Sign In | Auth | `Sign in.png` | `/sign-in` | Phone + password login |
| Login | Auth | `Login.png` | `/login` | Alternate email login variant |
| OTP | Auth | `otp.png` | `/otp` | 6-digit code entry after sign-up |
| Profile Set | Auth | `Profile Set.png` | `/profile-set` | Add photo, bio, bike model |
| Success | Auth | `Success.png` | `/success` | Green check, "Account created" |

## 2. Dashboard (green group)

| Screen | Group | PNG File | Route | Description |
|---|---|---|---|---|
| Dashboard | Dashboard | `Dashboard-1.png` (overview: `Dashboard.png`) | `/dashboard` | Home with Today's Task, Sale Near You, Need Help, Featured Stories, Nearby map |
| Side Menu | Dashboard | `Side Menu.png` | `/side-menu` | Full-screen nav drawer (opened from header) |

## 3. SOS / Emergency (pink group)

| Screen | Group | PNG File | Route | Description |
|---|---|---|---|---|
| SOS (pre-send) | SOS | `SOS-1.png` (overview: `SOS.png`) | `/sos` | Map + Labaid Hospital pin + audience checkboxes + Mark safe + **Call 999** |
| SOS (sent) | SOS | `SOS-2.png` | `/sos/sent` | Same view with green success banner: "SOS alert — sent to your selected audience!" |

## 4. Experience Share (cream group)

| Screen | Group | PNG File | Route | Description |
|---|---|---|---|---|
| Feed | Experience Share | `Experience Share.png` | `/experience` | Story bubbles + post cards with photo, likes, comments |
| New Post | Experience Share | *(from canvas: `Experience Share.png`)* | `/experience/new` | Write-post form, upload photo |
| Photo Detail | Experience Share | *(from canvas: `Experience Share.png`)* | `/experience/[id]` | Full-screen photo + comments bottom sheet |

## 5. People in Need (blue group)

| Screen | Group | PNG File | Route | Description |
|---|---|---|---|---|
| Requests List | People in Need | `People i eed.png` (overview: `People in need.png`) | `/people-in-need` | Requests like "Need a litre of Petrol — 200 TK — 7 min" with yellow Call Back |
| New Request | People in Need | *(from canvas: `People in need.png`)* | `/people-in-need/new` | Title / description / photo upload form |
| Request Detail | People in Need | *(from canvas: `People in need.png`)* | `/people-in-need/[id]` | Requester gallery + distance + helpers list |

## 6. Profile (orange group)

| Screen | Group | PNG File | Route | Description |
|---|---|---|---|---|
| Profile | Profile | `Profile.png` | `/profile` | Avatar, bike, stats, quick actions |
| Edit Profile | Profile | `Edit Profile.png` | `/profile/edit` | Editable fields + driving license upload dialog |
| Friends | Profile | `Friends.png` | `/profile/friends` | Friends list |
| Friend Requests | Profile | `friend request.png` | `/profile/friend-requests` | Incoming requests (accept/decline) |
| Gifts | Profile | `Gifts.png` | `/profile/gifts` | Gift catalog |
| Points | Profile | `Points.png` | `/profile/points` | Points balance + history |

## 7. Moto Recycle (mint group)

| Screen | Group | PNG File | Route | Description |
|---|---|---|---|---|
| Marketplace | Moto Recycle | `Moto Recycle.png` | `/recycle` | Helmet grid with bike-model filter |
| New Listing | Moto Recycle | *(from canvas: `Moto Recycle.png`)* | `/recycle/new` | Title / price / condition / photos form |
| Product Detail | Moto Recycle | *(from canvas: `Moto Recycle.png`)* | `/recycle/[id]` | Full photo + seller info + "Add to seller" CTA |

## 8. Task Planner (light-green group)

| Screen | Group | PNG File | Route | Description |
|---|---|---|---|---|
| Tasks | Task Planner | `Task-1.png` (overview: `Task.png`) | `/tasks` | Weather card + Remaining Tasks + Completed Tasks |
| New Task | Task Planner | *(from canvas: `Task.png`)* | `/tasks/new` | Title / date picker / time picker form |

## 9. Utility (grey group)

| Screen | Group | PNG File | Route | Description |
|---|---|---|---|---|
| Traffic Laws | Utility | `Traffic laws.png` | `/traffic-laws` | Law list + detail article + upload video flow |
| Change Password | Utility | `Change Password.png` | `/change-password` | Old / new / confirm password form |
| Report | Utility | `Report.png` | `/report` | Report abuse or incident |
| Location | Utility | `Location.png` | `/location` | Location picker / current location |
| Instant Assistant | Utility | `Instant Assistant.png` | `/instant-assistant` | Quick help / chat widget |
| Trip | Utility | `Trip.png` | `/trip` | Trip log history |
| Gallery | Utility | `Gallery.png` | `/gallery` | Photo grid |

## 10. Additional pages

| Screen | Group | PNG File | Route | Description |
|---|---|---|---|---|
| Misc | Utility | `Additional pages.png` | *(per sub-route)* | Catch-all for one-off frames discovered during build |

---

## Source image housekeeping

These files in the Figma folder are **fragments / Figma layer exports**, not real screens — ignore during scaffolding:

- `Rectangle 2277.png`, `Rectangle 2277-1.png`, `Rectangle 2277-2.png`, `Rectangle 2423.png`, `Rectangle 2424.png`, `Rectangle 2426.png`
- `Group 137.png`, `Group 1827.png`
- `elements.png`, `elements-1.png`, `elements-2.png`
- `Frame 5204.png` — sub-frame of Moto Recycle, covered by the main canvas

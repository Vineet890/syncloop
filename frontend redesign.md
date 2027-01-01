# SyncLoop — Premium SaaS Frontend Redesign

## 1. Objective

Act as a senior product designer, frontend engineer, and UX specialist with experience shipping high-quality B2B SaaS products.

Redesign the entire existing SyncLoop frontend into a visually distinctive, production-quality asynchronous video collaboration platform.

This application will be showcased for a frontend engineering internship where product taste, attention to detail, AI-assisted development, and shipping functional software are major evaluation criteria.

The result must feel like a real startup product, not a generic AI-generated website, student project, dashboard template, or Dribbble concept with nonfunctional elements.

Implement the redesign directly in the existing repository. Do not merely provide recommendations, designs, or an implementation plan.

## 2. Understand the existing application

Before modifying anything, thoroughly inspect the current frontend, backend routes, models, authentication, WebSocket events, API contracts, deployment configuration, and existing screenshots.

SyncLoop is an asynchronous video collaboration platform for distributed engineering teams.

Existing functionality includes:

- Workspace creation and switching.
- User authentication and registration.
- Camera and screen recording.
- Video uploads and playback.
- Asynchronous meeting threads.
- AI-generated transcription and summaries.
- Contextual AI question answering through Sync Intelligence.
- Nested comments and discussions.
- Workspace member management.
- Thread-level access management.
- Invitations and notifications.
- Workspace analytics and search.
- Real-time synchronization through Socket.IO.
- Account management.
- Light and dark themes.

Existing technology stack:

- React 19 and Vite.
- JavaScript and JSX.
- Tailwind CSS v3.
- React Router.
- Recharts.
- Socket.IO client.
- Node.js and Express.
- MongoDB and Mongoose.
- Cloudinary.
- Groq.
- JWT authentication.
- Vercel frontend deployment.
- Existing separately hosted backend.

Preserve this architecture.

## 3. Non-negotiable engineering constraints

This is primarily a frontend redesign, not a full-stack rewrite.

- Do not rebuild the backend.
- Do not change database schemas.
- Do not change API contracts, endpoint URLs, request methods, payloads, or response structures.
- Do not modify authentication or authorization semantics.
- Do not replace existing functionality with mocked implementations.
- Do not remove any working feature to simplify the interface.
- Do not introduce new paid services, AI providers, or external infrastructure.
- Do not migrate the project to Next.js, TypeScript, or another framework.
- Do not unnecessarily upgrade existing dependencies.
- Do not expose secrets or backend credentials.
- Do not use production user data for destructive testing.
- Preserve existing uncommitted user changes.

Keep existing business logic, API calls, component state, refs, event listeners, and data flow wherever possible.

Extract reusable presentation components where beneficial, but avoid unnecessary architectural abstraction.

If a pre-existing backend issue is discovered, document it separately. Do not silently modify the backend or expand the project scope.

## 4. Creative direction

Design SyncLoop around the concept of **calm, connected productivity**.

Use the product design principles of Linear, Loom, Slack, and Notion as quality benchmarks, not as interfaces to copy.

The application should communicate:

- Precision.
- Clarity.
- Speed.
- Trust.
- Collaboration.
- Professional craftsmanship.

Create a distinctive visual language using SyncLoop's existing infinity-loop identity.

The loop motif may be incorporated subtly into the brand mark, workflow illustrations, or product storytelling, but should not become repetitive decoration.

### Absolutely avoid AI-generated design clichés

Do not use:

- Purple and blue gradients everywhere.
- Giant glowing background blobs.
- Glassmorphism on every surface.
- Excessive backdrop blur.
- Floating decorative cards without purpose.
- Generic bento grids for every section.
- Oversized pill-shaped buttons.
- Excessive rounded corners.
- Unnecessary sparkles or AI icons.
- Neon borders.
- Constant animations.
- Excessively large dashboard headings.
- Repetitive icon-heading-description card layouts.
- Generic stock photographs of office teams.
- Fake customer logos, reviews, ratings, or usage statistics.
- Marketing phrases such as "Revolutionize your workflow", "Supercharge productivity", or "Unlock the power of AI".

Eye-catching design should come from composition, typography, product storytelling, visual hierarchy, and exceptional execution.

## 5. Design system

Establish a coherent design system before redesigning individual pages.

Extend and repair the existing CSS-variable architecture in `frontend/src/index.css` and `frontend/tailwind.config.js`.

### Light theme

- Main canvas: #F7F8FA
- Primary surface: #FFFFFF
- Secondary surface: #F0F1F4
- Primary text: #17191F
- Secondary text: #5E6572
- Muted text: #737986
- Border: #E2E5EB
- Brand accent: #5145CD
- Brand hover: #4338B8
- Subtle brand background: #EEECFC
- Success: #1D8159
- Warning: #A8640B
- Destructive: #C83C42

### Dark theme

- Main canvas: #101115
- Primary surface: #181A20
- Secondary surface: #20232A
- Primary text: #F1F2F4
- Secondary text: #A6ABB6
- Muted text: #858B98
- Border: #2B2E37
- Brand accent: #A49BFF
- Primary button background: choose an accessible indigo with suitable foreground contrast.
- Subtle brand background: #25223A
- Success: #52C591
- Warning: #E5B367
- Destructive: #F2777D

These values are a starting point. Refine them where necessary to achieve consistent contrast and visual balance.

### Typography

Use Inter as the primary typeface, retaining a reliable system fallback.

Create intentional typographic hierarchy:

- Marketing hero: 56–76px on desktop.
- Marketing section headings: 32–44px.
- Application page headings: 26–32px.
- Section headings: 18–22px.
- Body text: 14–16px.
- Secondary metadata: 12–13px.

Prefer font weights between 400 and 700. Avoid making every heading extra bold.

Use readable line heights and appropriate letter spacing.

### Components

Build a small reusable component system covering:

- Buttons and icon buttons.
- Inputs and text areas.
- Cards and panels.
- Badges and status indicators.
- Dialogs and confirmation modals.
- Dropdown menus.
- Tooltips.
- Toast notifications.
- Empty states.
- Loading skeletons.
- Avatar components.
- Tabs where justified.
- Page and section headers.
- Theme switcher.

Use an intentional spacing scale based on 4px and 8px increments.

Use 6–12px corner radii for most application components. Reserve larger radii for occasional marketing visuals.

Use subtle borders as the primary means of defining surfaces. Shadows should communicate elevation, not decorate every element.

Maintain a consistent outline icon style. Reuse the existing SVG icons or introduce one lightweight icon library only if necessary.

## 6. Repair the light and dark mode implementation

Inspect:

- `frontend/src/App.jsx`
- `frontend/src/index.css`
- `frontend/tailwind.config.js`
- `frontend/src/components/layout/GlobalHeader.jsx`
- `frontend/src/pages/LandingView.jsx`
- `frontend/src/pages/LoginView.jsx`

The current application already stores `darkMode` in localStorage and applies `data-theme="dark"` to the document root.

Preserve this mechanism unless a minimal improvement is necessary.

The public landing page currently does not receive the theme state and toggle handler.

Implement a consistent theme switcher across:

- Public landing page.
- Login and registration pages.
- Authenticated home.
- Dashboard.
- Meeting threads.
- Team directory.
- Settings.

Ensure:

- Theme preference persists after refresh and navigation.
- Both themes have been individually designed.
- Theme changes do not trigger unnecessary API requests or page reloads.
- Initial theme rendering avoids a noticeable flash.
- System preference is respected when no preference has been explicitly selected.
- Inputs, charts, modals, menus, scrollbars, icons, and notifications remain legible.
- Hardcoded white and black colours are replaced with semantic tokens where appropriate.
- Tailwind CSS variable colours and opacity modifiers compile correctly; inspect whether existing HSL definitions need alpha-value support.
- The theme button is keyboard accessible and clearly labelled.

Do not simply invert colours.

## 7. Redesign the public landing page — highest priority

File: `frontend/src/pages/LandingView.jsx`

This is the most important first impression of SyncLoop.

A visitor should understand what the product does within five seconds, without creating an account.

### Navigation

Create a refined navigation bar with:

- SyncLoop logo and wordmark.
- Product.
- How it works.
- GitHub.
- Light/dark theme switch.
- Sign in.
- Primary Get started button.

Product and How it works should scroll to real sections.

Verify the GitHub repository URL against the actual project. The current footer appears to reference the older `silent-meeting` repository name.

On mobile, implement a compact, functional navigation menu.

### Hero section

Use a confident editorial composition rather than a generic centered gradient headline.

Suggested copy:

**Stay in sync. Skip the meeting.**

Record an update, share context, and move work forward — without finding another time to meet.

Primary CTA: Get started

Secondary CTA: See how it works

Small supporting text: Built for distributed engineering teams.

Create an asymmetrical desktop layout with the product message and a substantial product preview, or a carefully composed editorial hero followed immediately by a wide product preview.

Keep the CTA and recognizable product UI visible within the initial desktop viewport.

### Signature product showcase

Create a high-fidelity product preview demonstrating a realistic engineering discussion.

Example thread: Sprint planning — API integration.

Show a coherent miniature SyncLoop interface containing:

- Workspace navigation.
- Thread title and status.
- Video update preview.
- AI-generated summary.
- Example action items.
- Contextual team discussion.
- Sync Intelligence panel.

Build the preview using actual frontend components or dedicated lightweight HTML/CSS presentation components that share the application's design system.

Use realistic, clearly labelled illustrative sample content. Never present demonstration content as real customer activity.

A visitor should be able to understand the application's core workflow without logging in.

Do not use a generic dashboard screenshot or an unrelated image as the main hero visual.

If there are preview interactions, implement them honestly using isolated local demo state. Do not connect sample interactions to production APIs or imply they are live backend operations.

### Product storytelling sections

Design the following sections with varied layouts, meaningful visual demonstrations, and restrained use of text.

**Record on your schedule**

Show the recording interface with camera and screen capture options.

**Get the context without watching everything**

Demonstrate an example AI summary and transcript. Present clearly formatted action items using sample data.

**Keep conversations connected**

Demonstrate video replies and nested contextual comments.

**Your team's shared context**

Show workspace organization, member access, and search.

Avoid four identical feature cards. Each section should visually demonstrate the corresponding capability.

### How it works

Present a simple, compact workflow:

01 — Create a thread.

02 — Record and share an update.

03 — Review summaries and respond when ready.

Use an understated visual connection inspired by the SyncLoop brand.

### Closing section

Suggested headline:

**Less scheduling. More progress.**

Include one clear CTA leading to the existing authentication flow.

Remove the existing waitlist messaging unless an actual waitlist exists.

Remove unsupported claims about instant processing, guaranteed productivity improvements, or customer adoption.

Create a compact footer containing real navigation, the GitHub repository, contact information, and the existing author attribution.

The landing page should be memorable, coherent, and concise. Do not make it unnecessarily long.

## 8. Redesign authentication

File: `frontend/src/pages/LoginView.jsx`

Create a polished authentication experience that feels like a continuation of the landing page.

On desktop, use a balanced split layout:

- One side: a restrained product visual or short workflow demonstration.
- Other side: a focused authentication form.

On mobile, prioritize the form.

Include:

- SyncLoop branding.
- Theme switcher.
- Clear sign-in and account creation states.
- Properly labelled fields.
- Password visibility control.
- Accessible validation.
- Disabled/loading submit state.
- Clear backend and network errors.
- Navigation back to the public landing page.

Preserve the actual `/api/auth/login` and `/api/auth/register` endpoints, field names, token storage, user storage, and successful authentication behavior.

Do not add fake Google authentication, SSO, password reset, or other authentication options unless they are already implemented.

Do not display developer-facing error messages such as "Is the backend running?" to ordinary users. Provide understandable messages and retry guidance instead.

## 9. Redesign the authenticated application shell

Files:

- `frontend/src/components/layout/ProtectedLayout.jsx`
- `frontend/src/components/layout/GlobalHeader.jsx`
- `frontend/src/components/Sidebar.jsx`
- `frontend/src/components/layout/GlobalFooter.jsx`
- `frontend/src/components/ui/NotificationBell.jsx`

Create a professional application shell with:

- Persistent desktop sidebar, open by default.
- Optional collapsible desktop navigation.
- Mobile navigation drawer.
- Compact header.
- Clear active workspace context.
- Notification bell.
- Theme switcher.
- User account menu.
- Consistent page content spacing.

### Sidebar

Target a width of approximately 224–248px.

Organize navigation into logical sections:

- Home.
- Analytics & Search.
- Team.
- Settings.
- Workspaces.

Improve workspace selection and creation using existing backend functionality.

Provide visible active navigation states and distinguish selected workspaces.

Do not create navigation items for features that do not exist.

Ensure long workspace names truncate gracefully.

The sidebar should not consume unnecessary screen space or collapse into an unusable layout on smaller displays.

### Header

Use a compact header around 56–64px high.

Remove decorative status badges and unnecessary duplicated branding.

The current connectivity status relies on `navigator.onLine`. Do not imply this guarantees backend availability or successful synchronization.

Display connectivity information accurately.

Create a refined, keyboard-accessible notification dropdown and profile menu.

Retain invitation acceptance, invitation rejection, notification read states, and logout behavior.

## 10. Redesign the authenticated home

File: `frontend/src/pages/HomeView.jsx`

Replace the existing oversized, glowing welcome hero with a practical workspace overview.

The page should answer:

- Where am I?
- What is my team discussing?
- How do I create an update?
- What should I return to?

### Layout

Use:

- A compact personalized greeting.
- Current workspace name.
- Primary New thread action.
- Thread creation form.
- Recent threads.
- Relevant existing workspace invitation information.
- Useful navigation shortcuts.

The thread composer should be compact, structured, and clearly labelled.

Preserve the existing thread title and agenda fields.

The backend requires both title and agenda, with maximum lengths defined by the Meeting model. Reflect these constraints in frontend validation.

Display recent discussions using real API data.

Prefer clean rows or compact cards showing:

- Thread title.
- Agenda excerpt.
- Open or closed status.
- Creation date or relative time.
- Other metadata only if genuinely returned by the backend.

Do not fabricate participant counts, unread activity, durations, or thumbnails.

Make it easy to create a thread from the first viewport.

Provide a clear onboarding empty state for new users and empty workspaces.

Never leave new users looking at a blank screen.

## 11. Redesign analytics and search

File: `frontend/src/pages/Dashboard.jsx`

Turn this page into a functional workspace intelligence dashboard.

Use the actual analytics response fields:

- `activeThreads`
- `resolvedDiscussions`
- `totalVideos`
- `chartData`

Create a compact metric strip followed by the existing Recharts visualization of active discussions.

Charts should have:

- Legible axes.
- Appropriate chart labels.
- Theme-aware tooltips.
- Restrained colours.
- Responsive dimensions.
- Meaningful empty and loading states.

Do not invent historical trends, percentages, productivity scores, or comparisons.

Preserve workspace-specific search using the existing search endpoint.

Improve search with:

- Clear input and submit affordance.
- Keyboard submission.
- Visible searching state.
- Result count when known.
- Clear empty results.
- Error recovery.
- Clickable results leading to the corresponding existing meeting.

Organize active and closed threads into a clean, scannable list.

Keep existing thread creation functionality accessible.

Do not use a generic grid of oversized metric cards.

## 12. Redesign the meeting workspace — flagship application screen

Files:

- `frontend/src/pages/MeetingView.jsx`
- `frontend/src/components/meeting/VideoThread.jsx`
- `frontend/src/components/meeting/VideoRecorder.jsx`
- `frontend/src/components/meeting/SyncIntelligenceChat.jsx`

This is the most important authenticated product screen.

Design it as a focused asynchronous collaboration workspace.

### Meeting header

Include:

- Workspace or navigation context.
- Thread title.
- Agenda.
- Open or closed status.
- Existing access-management controls.
- Existing member information.
- Relevant thread actions.

Organize secondary controls into a sensible overflow menu.

Preserve existing permission checks and access restrictions.

### Desktop layout

Use a purposeful two-column arrangement:

- Main content area: approximately 65–70%.
- Supporting panel: approximately 30–35%.

The main area contains the video discussion thread.

The supporting panel contains the recording interface and Sync Intelligence.

The supporting panel may use tabs or a sticky layout if this improves usability, but do not unmount or recreate recording components during an active recording.

On smaller screens, stack the content in a logical order or provide accessible tabs while preserving component state.

### Video thread

Improve the existing video reply presentation.

Each reply should feel like a coherent discussion entry, containing available:

- Author information.
- Creation time.
- Video player.
- AI summary.
- Transcript.
- Contextual comments.
- Existing delete controls when authorized.

Preserve the native video controls and existing `videoUrl`.

Do not autoplay uploaded videos.

Keep the video aspect ratio consistent.

Give the summary clear visual hierarchy without excessive branding or decoration.

Display transcripts in an accessible expandable section when available.

Use existing `textContent` and `transcript` fields. Do not invent additional structured summary fields.

If extracting action items for presentation, only format information already present in the response. Never fabricate owners, deadlines, or task completion states.

### Recording interface

Redesign the existing recorder with:

- Camera recording option.
- Screen recording option.
- Recording preview.
- Clear active recording state.
- Stop and upload action.
- Cancel action.
- Uploading and processing feedback.
- Permission-denied feedback.
- Closed-thread state.

Preserve:

- `MediaRecorder` functionality.
- `getUserMedia`.
- `getDisplayMedia`.
- Media refs and stream lifecycle.
- Audio capture behavior.
- Existing upload flow.
- Recording cancellation.
- Browser stop-sharing handling.

The current upload request uses FormData containing `video` and `meetingId`. Preserve these exact fields.

Do not replace the native recording implementation with a visually attractive but incomplete substitute.

Do not display fake percentage-based upload or AI processing progress when the backend does not provide it.

### Sync Intelligence

Make Sync Intelligence feel like an integrated assistant for the current thread rather than a generic chatbot.

Include:

- Clear panel title.
- Contextual description.
- Suggested questions for empty conversations.
- Readable AI responses.
- Distinct user and assistant messages.
- Thinking state.
- Scrollable conversation area.
- Accessible input and submit control.
- Error recovery.

Suggested questions:

- What are the key decisions?
- What action items were discussed?
- Summarize this thread.

These suggestions must populate the existing input or trigger the real existing chat flow.

Preserve the `/api/meetings/:id/chat` endpoint and its `{ message }` payload and `answer` response.

Render Markdown safely, including headings, lists, bold text, and inline code. Do not enable arbitrary raw HTML or use unsafe HTML injection.

Improve request error handling so the assistant cannot remain permanently stuck in a loading state after a failed request.

### Nested discussions

Improve existing comment threads using:

- Clear author names.
- Readable timestamps.
- Subtle hierarchy lines.
- Controlled indentation.
- Reply actions.
- Accessible text inputs.
- Delete confirmation where applicable.

Avoid deeply nested cards inside cards.

Preserve the existing `replyId`, `text`, and `parentCommentId` request fields.

Preserve all real-time comment updates.

## 13. Redesign team management

File: `frontend/src/pages/TeamView.jsx`

Create a professional team directory with:

- Workspace context.
- Member list.
- Owner/member distinctions based on existing data.
- Pending invitations.
- Invite teammate form or dialog.
- Existing member removal functionality.
- Clear feedback for successful and failed actions.

Use a clean table or compact list on desktop, with a mobile-friendly equivalent.

Preserve backend permissions and existing confirmation flows.

Do not invent new roles or permission levels.

Destructive member removal must remain explicitly confirmed.

## 14. Redesign settings

File: `frontend/src/pages/SettingsView.jsx`

Create a straightforward settings experience organized around actual available functionality.

Include:

- Profile information.
- Existing name editing.
- Appearance preferences using the existing theme system.
- Clearly separated account deletion section.

Preserve:

- `/api/user/rename`
- `/api/user/delete`
- Existing localStorage synchronization.
- Existing logout and redirect behavior.
- Account deletion confirmation.

Do not introduce unsupported settings such as notification preference persistence, password changes, billing, or subscription management.

## 15. Preserve all integration contracts

Inspect and preserve `frontend/src/utils/api.js`.

The existing application uses `VITE_API_URL` for backend connectivity.

Do not replace the shared API helper with hardcoded URLs or a new incompatible request system.

Preserve:

- JWT Bearer authorization.
- Existing token and user storage keys.
- JSON request handling.
- FormData upload behavior.
- Authentication expiration behavior.
- Existing error response semantics.

Pay particular attention to the current global handling of 401 and 403 responses. Do not introduce authentication loops or bypass permission-denied responses.

Preserve all existing API integration groups:

- `/api/auth`
- `/api/user`
- `/api/workspaces`
- `/api/meetings`
- `/api/replies`
- `/api/comments`
- `/api/notifications`
- `/api/search`
- `/api/analytics`

Preserve the authenticated Socket.IO connection and the following events:

- `join_meeting`
- `new_reply`
- `reply_deleted`
- `meeting_closed`
- `new_comment`
- `comment_deleted`

Do not duplicate event listeners or create multiple unnecessary socket connections.

Maintain the existing routes:

- `/`
- `/login`
- `/dashboard`
- `/team`
- `/settings`
- `/meetings/:id`

Remember that `/` currently renders either the landing page or authenticated home depending on authentication.

Do not break direct navigation, protected routing, refresh behavior, browser history, or Vercel SPA rewrites.

## 16. Responsive design and accessibility

Test the entire application at:

- 1920px.
- 1440px.
- 1280px.
- 1024px.
- 768px.
- 390px.
- 360px.

Ensure:

- No unintended horizontal overflow.
- No overlapping content.
- No clipped headings or controls.
- No inaccessible menus.
- No overflowing charts.
- No broken video aspect ratios.
- No excessively narrow content columns.
- No off-screen modal controls.
- No hidden primary actions.

Use semantic HTML.

Provide accessible labels for icon-only controls.

Maintain visible keyboard focus.

Implement accessible modal focus management and Escape-key dismissal where appropriate.

Ensure readable colour contrast aligned with WCAG AA.

Use reduced-motion preferences.

Keep touch targets adequately sized.

## 17. Interaction design

Use subtle, purposeful micro-interactions.

Examples:

- Button hover and pressed states.
- Dropdown transitions.
- Sidebar opening and closing.
- Loading skeletons.
- Toast entrance and dismissal.
- Tab transitions.
- Smooth expansion of transcripts.
- Restrained landing page entrance animations.

Prefer CSS transitions around 120–220ms.

Do not add heavy animation libraries merely for decoration.

Avoid animation that delays access to content or interferes with recording, form submission, or navigation.

## 18. Loading, errors, and empty states

Every network-dependent screen must distinguish:

- Initial loading.
- Successful data retrieval.
- Empty results.
- Failed requests.
- Permission restrictions.

Specifically address:

- Slow initial backend response.
- Workspace loading.
- No workspaces.
- No video threads.
- No video replies.
- No comments.
- No notifications.
- No analytics data.
- No search results.
- AI service errors.
- Recording permission denial.
- Upload failure.
- Unavailable meeting.
- Expired authentication.

The existing MeetingView can remain on its loading screen when meeting retrieval fails. Inspect and resolve this presentation-level issue without weakening authorization.

Use actionable retry controls where appropriate.

Do not hide actual backend errors behind fake successful UI states.

## 19. Performance and implementation quality

- Retain the existing Vite architecture.
- Avoid unnecessary dependencies.
- Avoid heavy imagery or autoplay video on the landing page.
- Optimize any demonstration assets.
- Prevent layout shifts.
- Remove unused styling only after verifying it is unused.
- Preserve browser compatibility.
- Avoid unnecessary rerenders.
- Clean up event listeners.
- Preserve media stream cleanup.
- Avoid unnecessary API polling.
- Use responsive images and lazy loading where appropriate.
- Maintain clean component structure.

Update `frontend/index.html` with accurate product title and description if needed.

Ensure the existing favicon and logo are consistently used.

Avoid exposing the default Vite branding.

## 20. Execution workflow

Complete the work in the following order:

### Phase 1 — Audit and baseline

1. Inspect the entire repository.
2. Check existing Git status and preserve a safe baseline.
3. Install dependencies using the existing lockfile.
4. Run the current frontend build and lint checks.
5. Start the local development server.
6. Use browser automation to inspect the existing UI.
7. Capture baseline screenshots.
8. Identify existing issues separately from redesign regressions.

### Phase 2 — Foundation

Implement the design tokens, reusable components, typography, themes, application shell, and responsive navigation.

### Phase 3 — High-impact pages

Implement:

1. Landing page.
2. Authentication.
3. Authenticated home.
4. Meeting workspace.

Prioritize these pages because they are the main product experience.

### Phase 4 — Remaining application

Redesign analytics, search, team directory, settings, notifications, dialogs, and all secondary states.

### Phase 5 — Visual refinement

Use available browser automation or Playwright MCP to inspect every page visually.

Capture screenshots in both light and dark themes.

Review them as a senior product designer would.

Look specifically for:

- Inconsistent spacing.
- Poor alignment.
- Excessive visual density.
- Empty or wasted space.
- Weak visual hierarchy.
- Typography inconsistencies.
- Generic design patterns.
- Unnecessary decoration.
- Broken responsive layouts.
- Low-contrast text.

Perform an actual second refinement pass based on observed screenshots.

Do not declare the UI complete immediately after generating the first implementation.

### Phase 6 — Regression testing

Run:

- `npm ci`
- `npm run build`
- `npm run lint`

Use the appropriate frontend directory.

Resolve newly introduced errors. Document unrelated baseline warnings rather than disabling lint rules to hide them.

Perform browser-based end-to-end checks using an authorized disposable test account and test workspace.

Verify:

- Landing page navigation and CTAs.
- Sign-in and registration.
- Logout and protected routes.
- Theme persistence.
- Workspace creation and switching.
- Thread creation.
- Direct meeting navigation.
- Camera recording.
- Screen recording.
- Recording cancellation.
- Video upload and playback.
- AI summary rendering.
- Sync Intelligence requests.
- Comments and nested replies.
- Real-time synchronization.
- Thread closure.
- Access management.
- Search and analytics.
- Team invitations.
- Notification actions.
- Profile updates.
- Destructive-action confirmation dialogs.
- Responsive navigation.
- Hard refresh on nested routes.

Use two authorized sessions for real-time synchronization testing where possible.

Do not delete real accounts, remove real team members, or close real production threads during testing.

Mark functionality that cannot be tested due to missing credentials, browser permissions, or backend availability as unverified. Never report unexecuted tests as passed.

## 21. Vercel deployment

Inspect the existing Vercel project and deployment configuration.

Preserve:

- Existing Vercel project.
- Existing production domain.
- Frontend root directory.
- Existing production environment variables.
- Existing backend deployment.
- `VITE_API_URL`.
- Existing `frontend/vercel.json` SPA rewrite behavior.

Check the currently authenticated Vercel account and project linkage using available tooling.

Do not create a duplicate Vercel project.

Do not expose environment variable values.

Prepare a preview deployment after the application passes its build and regression gates, if the existing project configuration permits this.

Remember that the backend uses `CORS_ORIGIN` for both Express requests and Socket.IO. A preview URL may require separate authorized configuration; do not weaken CORS protections or change the production backend without approval.

When I explicitly instruct you to deploy to production:

1. Verify that all required build and functional checks have passed.
2. Verify the correct existing Vercel project and production environment.
3. Deploy using the existing authenticated Vercel CLI, integration, or established repository deployment workflow.
4. If the project uses the Vercel CLI, use the existing project linkage and appropriate working directory for the production deployment.
5. Do not require me to perform deployment manually unless authentication or permissions genuinely prevent you from proceeding.
6. Verify the existing production URL in a browser.
7. Check landing page rendering, authentication, theme switching, backend connectivity, and route refresh behavior.
8. Confirm deployment success using actual deployment output.
9. Provide the production URL and deployment identifier where available.
10. Retain a clear rollback path to the previous working deployment.

Never claim deployment succeeded without verification.

## 22. Final deliverables

At completion, provide:

- A concise summary of the implemented redesign.
- Before-and-after screenshots.
- Light and dark mode screenshots.
- Desktop and mobile screenshots.
- List of modified files.
- Newly introduced dependencies, if any, with justification.
- Build and lint results.
- Actual regression testing results.
- Any unverified functionality or existing blockers.
- Confirmation of whether backend files were modified.
- Preview URL, if created.
- Production deployment URL only after production deployment is authorized and verified.

## Definition of done

SyncLoop must look like a real, thoughtfully designed SaaS application that could be presented to a startup founder or senior product designer.

The website must be visually impressive because of its clarity, composition, attention to detail, and functional product experience — not because of excessive decoration.

All existing backend-supported functionality must remain intact.

The design must work across light mode, dark mode, desktop, and mobile.

Do not expand the project with unnecessary features.

Do not stop at planning.

Begin by inspecting the existing codebase, establishing a safe baseline, and then implement the complete frontend redesign.
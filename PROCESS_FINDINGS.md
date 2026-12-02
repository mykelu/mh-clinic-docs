# Process, Flow and Capture Findings

> **Navigation:** [Knowledge Base Home](README.md) · [Master Index](INDEX.md) · [Short Deck Library](decks/04-persona-feature-library.md) · [Reviewed Images](decks/persona-features/screenshots.md) · [Coverage](decks/persona-features/coverage.csv)
>
> **Doc ID:** `MHD-REF-10` · **Type:** Reference · **Audience:** Engineering, solutions, design and documentation teams · **Revised:** 2 December 2026 · All examples use synthetic data.

This register brings together findings noticed while following processes, checking variations and capturing visual guides. It separates observed behavior, design questions, missing evidence and resolved documentation defects. A suggestion is not a confirmed product bug or an approved change. Priorities below are triage suggestions; team assignment and acceptance remain pending.

## 1. Evidence and coverage

The current update contains **1,968 / 1,968 checked task paths (100.0%)**, 8,024 reviewed screenshot files and 0 pending paths in the current plan. Use the [1,968-row process observation ledger (CSV)](decks/persona-features/process-observations.csv) or [structured ledger (JSON)](decks/persona-features/process-observations.json) to inspect every checked deck’s recorded context, limits, steps and expected result. These complete source-note extracts are broader than the triaged findings below; routine prerequisites are not automatically defects.

The [coverage tracker](decks/persona-features/coverage.csv) records the current plan and shows pending status as new paths are added. Individual [persona guides](INDEX.md) describe additional variations, qualification boundaries, recovery paths and unverified outcomes. Zero raw Accounting/CRM candidates does not establish exhaustive combinations. The [image index](decks/persona-features/screenshots.md) provides originals, including supplementary captures that are not primary slide images.

Continue using this register for observed workflows, capture problems and follow-up. The [Elephant-Goldfish review](DECK_REVIEW.md) records the library findings, applied documentation changes and open release checks. Keep real client data, infrastructure details, authentication material and internal logs out of the public register.

## 2. Triage overview

The [findings CSV](decks/persona-features/process-findings.csv) contains every finding and its suggested priority, impact, next action and evidence path. Paths in the CSV are relative to the repository root.

| ID | Topic | Current status | Suggested priority |
| :--- | :--- | :--- | :--- |
| [F-001](#f-001) | Export rendering | Open · Engineering | High |
| [F-002](#f-002) | Repeated-image preview | Open root cause · Engineering | High |
| [F-003](#f-003) | Secondary text size | Open · Design/documentation | Medium |
| [F-004](#f-004) | Enlarged controls | Open · Design/documentation | Medium |
| [F-005](#f-005) | Long headings and summary copy | Open · Documentation | Medium |
| [F-006](#f-006) | Summary illustration meaning | Open · Solutions/documentation | Medium |
| [F-007](#f-007) | Partial label formatting | Open · Engineering/documentation | Low |
| [F-008](#f-008) | Correction walkthrough mismatch | Resolved in this update · Documentation | Medium |
| [F-009](#f-009) | Missing membership detail images | Resolved in this update · Documentation | Medium |
| [F-010](#f-010) | Annual cadence versus monthly benefits | Observed · Solutions decision requested | Medium |
| [F-011](#f-011) | Unlimited access wording | Observed · Solutions decision requested | Medium |
| [F-012](#f-012) | Review versus save and entitlement | Observed boundary · Solutions/documentation | Medium |
| [F-013](#f-013) | Unsent draft retention and reload | Observed boundary · Solutions decision requested | Medium |
| [F-014](#f-014) | Default policy versus signed record | Observed · Solutions decision requested | Medium |
| [F-015](#f-015) | Selection context missing from illustration | Open capture follow-up · Documentation | Medium |
| [F-016](#f-016) | Browser confirmation not pictured | Open capture limitation · Documentation | Low |
| [F-017](#f-017) | Generic dynamic-action inventory | Observed · Engineering/documentation | Medium |
| [F-018](#f-018) | Placeholder versus stored rules | Observed · Solutions decision requested | Medium |
| [F-019](#f-019) | Unverified variations and missing options | Open verification backlog · Solutions/engineering | High |
| [F-020](#f-020) | Accessibility and translation coverage | Open verification limitation · Design/documentation | Medium |
| [F-021](#f-021) | Saved targets in a draft editor preview | Observed · Solutions decision requested | Medium |
| [F-022](#f-022) | Workplan browser confirmation evidence | Open capture follow-up · Documentation | Low |
| [F-023](#f-023) | Assessment confirmation error wording | Observed · Solutions decision requested | Medium |
| [F-024](#f-024) | Cancellation override clearing and inheritance | Observed · Solutions decision requested | Medium |
| [F-025](#f-025) | Whitespace-only assessment review evidence | Open capture limitation · Documentation | Low |
| [F-026](#f-026) | Saved evidence and withheld annual totals | Observed · Solutions decision requested | Medium |
| [F-027](#f-027) | Different actions after voiding a workplan record | Observed · Solutions decision requested | Medium |
| [F-028](#f-028) | Report period and Manila submission year | Observed · Design/documentation | Medium |
| [F-029](#f-029) | Fixed report slot during correction | Observed · Solutions decision requested | Medium |
| [F-030](#f-030) | Configured contact email omitted from brand preview | Observed · Solutions decision requested | Medium |
| [F-031](#f-031) | Accessible theme sample during an invalid color edit | Observed · Design decision requested | Medium |
| [F-032](#f-032) | Existing location locked to its brand | Observed · Solutions decision requested | Medium |
| [F-033](#f-033) | Existing room locked to its physical location | Observed · Solutions decision requested | Medium |
| [F-034](#f-034) | Restored submission card still says Correction | Observed · Solutions decision requested | Medium |
| [F-035](#f-035) | Workplan register entry controls pictured without surrounding context | Resolved for the two entry guides · Documentation | Low |
| [F-036](#f-036) | Duplicate persona guide document ID | Resolved · Documentation | Medium |
| [F-037](#f-037) | Printed report retains the preview title | Observed · Solutions decision requested | Medium |
| [F-038](#f-038) | Browser print destination and paper choices | Open capture limitation · Documentation | Low |
| [F-039](#f-039) | Wrapped status labels in the A4 workplan printout | Observed · Design decision requested | Low |
| [F-040](#f-040) | Roster file field clears after staging | Observed · Design decision requested | Medium |
| [F-041](#f-041) | CSV-only back label on a workbook preview | Observed · Design decision requested | Low |
| [F-042](#f-042) | Population default on an unapplied roster | Observed · Solutions decision requested | Medium |
| [F-043](#f-043) | Previously linked workshop reopens with an empty code field | Observed · Solutions decision requested | Medium |
| [F-044](#f-044) | Roster links, reach and workplan deliveries | Observed · Solutions decision requested | Medium |
| [F-045](#f-045) | Singular staged roster status | Observed · Design decision requested | Low |
| [F-046](#f-046) | Intake follow-up inventory lists an action under Clinical history | Observed · Solutions and documentation | Medium |
| [F-047](#f-047) | Inserting follow-up leaves the appointment draft unsaved | Observed · Design decision requested | Medium |
| [F-048](#f-048) | Uninserted follow-up blocks saving other SOAP edits | Observed · Solutions decision requested | Medium |
| [F-049](#f-049) | Insertion confirmation and draft-save button use different labels | Observed · Design decision requested | Low |
| [F-050](#f-050) | Desktop roster file picker remains uncaptured | Open capture limitation · Documentation | Low |
| [F-051](#f-051) | Intermittent note workspace stalls in GCP captures | Open QA investigation · Engineering | Medium |
| [F-052](#f-052) | Sticky save bar overlaps early close-up captures | Observed · Capture and design review | Low |
| [F-053](#f-053) | Full page reload stalls after a confirmed synthetic save | Open QA investigation · Engineering | Medium |
| [F-054](#f-054) | Preliminary sign-in capture interrupts Counselor QA | Observed · Capture harness follow-up | Low |
| [F-055](#f-055) | Fixed appointment type in older clinical QA fixture | Corrected in the QA capture · Engineering | Medium |
| [F-056](#f-056) | Lifestyle medicine booking has no general intake follow-up entry | Observed · Solutions decision requested | Medium |
| [F-057](#f-057) | Pending institutional visits have no session-notes link | Observed · Solutions and design | Low |
| [F-058](#f-058) | Capture dates crossed midnight in Philippine Time | Resolved for the identified captures · Documentation | Low |
| [F-059](#f-059) | Password setup and team invitation review have different prerequisites | Observed · Solutions and design | Medium |
| [F-060](#f-060) | Invited staff captures lacked a standard gallery filter | Resolved · Documentation | Low |
| [F-061](#f-061) | Generic authenticator links return to the schedule without explanation | Observed · Engineering and Solutions | Medium |
| [F-062](#f-062) | Passkey identity refresh uses the word verify for two different actions | Observed · Solutions and design | Low |
| [F-063](#f-063) | The staff sign-in FAQ overstated when MFA is mandatory | Resolved · Documentation | Medium |
| [F-064](#f-064) | Case manager sees a Coordinator badge after verification | Observed · Solutions and design | Medium |
| [F-065](#f-065) | Passkey registration confirmation does not explain Case manager verification | Open verification gap · Engineering and Solutions | Medium |
| [F-066](#f-066) | Generated summary can read awkwardly for action titles | Observed · Engineering and documentation | Low |
| [F-067](#f-067) | Authenticator requirements differ between professional accounts | Observed · Solutions and documentation | Medium |
| [F-068](#f-068) | Supplementary screenshot appeared next to an unrelated step | Corrected in the Institutional counselor guide · Documentation | Medium |
| [F-069](#f-069) | Long appointment labels hide the visit time in the selector | Observed · Design and Solutions | Medium |
| [F-070](#f-070) | Disabled attestation leaves the chart prerequisite implicit | Observed · Engineering, Solutions and Design | Medium |
| [F-071](#f-071) | Lifestyle medicine queue omits two assigned synthetic visits | Observed · Engineering and Solutions | Medium |
| [F-072](#f-072) | Professional task inventory lists a staff benefit action | Observed · Engineering and Documentation | Medium |
| [F-073](#f-073) | A presenting concern can be saved after a sponsored no-show | Observed · Solutions decision requested | Medium |
| [F-074](#f-074) | Direct encounter links offer generic sign-in guidance for a scoped visit | Observed · Engineering and Design | Medium |
| [F-075](#f-075) | MSE panel summary gives the same setup hint for a practice restriction | Observed · Solutions and Design | Medium |
| [F-076](#f-076) | MSE validation identifies the domain and leaves the missing field implicit | Observed · Design and Documentation | Low |
| [F-077](#f-077) | A confirmed Lifestyle medicine visit has no accessible general session note | Observed · Engineering and Solutions | Medium |
| [F-078](#f-078) | Session notes gives no certificate eligibility hint before service is recorded | Observed · Engineering and Solutions | Low |
| [F-079](#f-079) | Certificate draft capture assumed the signing confirmation was already open | Resolved in the identified QA capture · Engineering and Documentation | Low |
| [F-080](#f-080) | The report link appears only after an eligible review | Observed · Solutions and Design | Low |
| [F-081](#f-081) | A privacy-withheld result gives little guidance on what to do next | Observed · Solutions and Design | Low |
| [F-082](#f-082) | The specialty report opens a generic unavailable page | Observed · Solutions and Design | Low |
| [F-083](#f-083) | The couples chart link appears before all roster care access is ready | Observed · Engineering and Solutions | Medium |
| [F-084](#f-084) | Group signing gives a generic refusal when signing MFA is missing | Observed · Engineering and Solutions | Medium |
| [F-085](#f-085) | The requester gets a generic Saved message after requesting note access | Observed · Design and Solutions | Low |
| [F-086](#f-086) | A disallowed note access expiry produces a generic note-details message | Observed · Engineering and Design | Medium |
| [F-087](#f-087) | The requester sees the same hidden-note copy across different request states | Observed · Solutions and Design | Low |
| [F-088](#f-088) | Risk alerts gives the same access checklist for the tested unavailable scopes | Observed · Solutions and Design | Medium |
| [F-089](#f-089) | Two professional menu entries use different wording from the opened pages | Observed · Design and Documentation | Low |
| [F-090](#f-090) | Four administration links use wording different from their page headings | Observed · Design and Documentation | Low |
| [F-091](#f-091) | The configuration manual described the consultation follow-up report as record retention | Documentation corrected · Documentation | Medium |
| [F-092](#f-092) | Booking channel review loses its selected brand on a full reload | Observed · Solutions and Design | Low |
| [F-093](#f-093) | Three administrator configuration paths need explicit preparation wording | Documentation corrected · Documentation | Low |
| [F-094](#f-094) | The statutory register starts with Review invoices inactive until a branch is selected | Observed · Design and Documentation | Low |
| [F-095](#f-095) | The isolated QA sender service is unavailable | QA limitation · Engineering and Solutions | Medium |
| [F-096](#f-096) | The statutory register clips the selected branch label | Observed · Design and Documentation | Medium |
| [F-097](#f-097) | Attendance policies and the SLA timer studio apply different no-show ranges | Observed · Engineering and Solutions | Medium |
| [F-098](#f-098) | Nine dated reports reject their prefilled month values | Observed · Engineering and Solutions | Medium |
| [F-099](#f-099) | The R01 Brand selector loads a company-wide scope | Observed · Design and Documentation | Medium |
| [F-100](#f-100) | The reporting manual called the R30 preview an NPS summary | Documentation corrected · Documentation | Medium |
| [F-101](#f-101) | Some report table headers run together visually | Observed · Design | Low |
| [F-102](#f-102) | An unsaved Report Studio edit disables Preview report | Observed · Solutions and Design | Low |
| [F-103](#f-103) | A Report Studio bar preview can contain withheld cells and no bars | Observed · Design and Documentation | Low |
| [F-104](#f-104) | The R15 matrix uses a technical privacy term for withheld counts | Observed · Design and Documentation | Low |
| [F-105](#f-105) | The R19 menu and page describe the feedback measure differently | Observed · Solutions and Documentation | Low |
| [F-106](#f-106) | R21 replaces both result tables with a single small-cohort privacy notice | Documentation corrected · Documentation | Low |
| [F-107](#f-107) | Report Studio had four distinct download paths missing from the task library | Documentation corrected · Documentation | Low |
| [F-108](#f-108) | The completed year label and its editable value visually run together | Observed · Design | Low |
| [F-109](#f-109) | The HMO confirmations link opens a generic unavailable page without an active contract | Observed · Engineering and Solutions | Medium |
| [F-110](#f-110) | The HMO report validates the date range and contract with one message | Observed · Solutions and Design | Low |
| [F-111](#f-111) | The clinical manual overstated what the disclosure and follow-up workspace includes | Documentation corrected · Clinical Solutions and Documentation | Medium |
| [F-112](#f-112) | One-line workflow screenshots become small in editable decks | Observed · Documentation and Design | Low |
| [F-113](#f-113) | Care pathway rule transitions share the Confirm change label | Observed · Solutions and Design | Low |
| [F-114](#f-114) | The sample matcher shows default requirements in several rule states | Observed · Solutions and Documentation | Low |
| [F-115](#f-115) | The selected Care pathways brand name is clipped at 1,160 pixels | Observed · Design and Solutions | Medium |
| [F-116](#f-116) | A confirmed specialty booking can leave disclosure and follow-up unavailable | Observed · Clinical Solutions and Design | Medium |
| [F-117](#f-117) | Clinical review acceptance controls and discussion availability | Observed · Clinical Solutions and Design | Medium |
| [F-118](#f-118) | Participation outcomes and missing-context recovery have separate examples | Verified for six roles · Clinical Solutions and Documentation | Medium |
| [F-119](#f-119) | Participation context becomes required without a visible required marker | Observed · Clinical Solutions and Design | Medium |
| [F-120](#f-120) | One capture showed a participation row in place of the save confirmation | Excluded from the checked decks · Documentation | Low |
| [F-121](#f-121) | Care pathways has different review steps for rules and intake versions | Observed · Solutions and Design | Medium |
| [F-122](#f-122) | Missing intake publication confirmation also calls out the title and reason | Observed · Solutions and Design | Low |
| [F-123](#f-123) | Full intake can publish with a single name question | Observed · Clinical Solutions and Design | Medium |
| [F-124](#f-124) | R21 labels make partial milestone suppression hard to read | Observed · Design and Solutions | Medium |
| [F-125](#f-125) | Clinical history offers both an on-page follow-up link and a separate follow-up page | Documented route variation · Clinical Solutions and Documentation | Low |
| [F-126](#f-126) | The sponsored service selector leaves out the terms needed to check a paid equivalent | Observed · Solutions and Design | Medium |
| [F-127](#f-127) | A long sponsored service name is clipped in its selected field | Observed · Design | Low |
| [F-128](#f-128) | Empty Session notes gives no direct link to start a draft | Observed · Clinical Solutions and Design | Medium |
| [F-129](#f-129) | Draft save controls use different wording in the appointment and Clinical history | Documented route variation · Clinical Solutions and Documentation | Low |
| [F-130](#f-130) | The first appointment draft capture missed the sticky save button | Corrected capture · Documentation | Medium |
| [F-131](#f-131) | Self-pay discount stays editable under two fallback settings that discard its value | Observed · Solutions and Design | Medium |
| [F-132](#f-132) | Sponsor terms labels sit in different grid cells from their selectors | Observed · Design and Engineering | Medium |
| [F-133](#f-133) | Appointment signing offers no MFA recovery link when a professional can open the form | Observed · Clinical Solutions and Engineering | Medium |
| [F-134](#f-134) | Some capture captions repeat the word Synthetic | Observed · Documentation and Engineering | Low |
| [F-135](#f-135) | Two Session notes links lead to different views of MSE | Observed · Clinical Solutions and Design | Medium |
| [F-136](#f-136) | The first GASS capture attempt missed the applicable-item controls | Corrected capture · Documentation | Low |
| [F-137](#f-137) | The issuer’s permission status shares a container with signing controls | Corrected capture · Documentation | Low |
| [F-138](#f-138) | Withdrawal uses different wording in the portal and on the verification page | Observed · Solutions and Design | Medium |
| [F-139](#f-139) | The certificate request shows only part of longer recipient and purpose values before signing | Observed · Design and Engineering | Medium |
| [F-140](#f-140) | Certificate status captures lost readability at slide scale | Corrected capture · Documentation | Low |
| [F-141](#f-141) | Issued certificate links lose their copy and open controls after reload | Observed · Solutions and Design | Medium |
| [F-142](#f-142) | Expired certificate sharing requests disappear from the client list | Observed · Solutions and Design | Low |
| [F-143](#f-143) | Prescription review clears fields when signing MFA is missing | Observed · Clinical Solutions and Engineering | Medium |
| [F-144](#f-144) | The first prescription review captures missed part of the action and its confirmation | Corrected capture · Documentation | Low |
| [F-145](#f-145) | Issued prescription printing and medication reconciliation have different access requirements | Verified role boundary · Clinical Solutions and Documentation | Low |
| [F-146](#f-146) | Specialty visit assignments can leave prescription workflows unavailable | Verified role boundary · Clinical Solutions and Engineering | Medium |
| [F-147](#f-147) | Certificate verification link appeared only for the checked issuer | Verified role boundary · Clinical Solutions and Documentation | Low |
| [F-148](#f-148) | Independent certificate draft confirmation refers to sharing | Observed · Clinical Solutions and Engineering | Low |
| [F-149](#f-149) | Full-width certificate status captures rendered with very small text | Fixed in guide · Documentation | Low |
| [F-150](#f-150) | Certificate signing MFA link returned both checked accounts to My schedule | Observed · Identity and Clinical Solutions | Medium |
| [F-151](#f-151) | Sandbox training setup gives a generic unavailable message on the operational installation | Verified installation boundary · Operations and Documentation | Low |
| [F-152](#f-152) | Workspace previews require Platform Master access | Verified role boundary · Platform Solutions and Documentation | Low |
| [F-153](#f-153) | Calendar preview counts unresolved events without identifying them in the summary | Observed · Institutional Solutions and Documentation | Low |
| [F-154](#f-154) | Earlier calendar manual conflated previewing and applying links | Fixed in guide · Documentation | Low |
| [F-155](#f-155) | The first walk-in capture stopped before the desk screen was checked | Observed during capture · Documentation QA | Low |
| [F-156](#f-156) | The IHC formulation manual omitted draft save and the ethics fields | Documentation gap · Verified in GCP QA | Medium |
| [F-157](#f-157) | Sticky save controls covered parts of the first note screenshots | Observed during capture · Documentation QA | Low |
| [F-158](#f-158) | The draft review empty message gives no qualification context | Observed workflow · Verified in GCP QA | Medium |
| [F-159](#f-159) | The sign-in instructions did not show what pre-approved acceptance activates | Resolved for the verified pre-approval flow · Documentation | Medium |
| [F-160](#f-160) | Reviewed assessment stays visible when its portability actions are unavailable | Observed workflow · Verified in GCP QA | Medium |
| [F-161](#f-161) | The generic concern task is listed for specialty charts where it is unavailable | Observed workflow · Verified in GCP QA | Medium |
| [F-162](#f-162) | The intake checklist, page heading and form title use different wording | Observed workflow · Verified in GCP QA | Low |
| [F-163](#f-163) | Appointment preparation changes the fields based on the duty station choice | Observed workflow · Verified in GCP QA | Low |
| [F-164](#f-164) | Guardian authority review and linking the case leave the portal access step open | Documentation gap · Verified in GCP QA | Medium |
| [F-165](#f-165) | The first preparation entry screenshot omitted the visible link text | Capture gap · Corrected in GCP QA | Low |
| [F-166](#f-166) | Nine guardian feature pages show the same unavailable message | Observed workflow · Verified in GCP QA | Medium |
| [F-167](#f-167) | The held guardian case leaves the front desk without an on-screen reviewer handoff | Observed workflow · Verified in GCP QA | Medium |
| [F-168](#f-168) | The authority decision, child record link and consent decision are separate steps | Observed workflow · Verified in GCP QA | Low |
| [F-169](#f-169) | The full held case capture included an unnecessary fictional contact line | Capture gap · Corrected in GCP QA | Low |
| [F-170](#f-170) | A confirmed specialty visit can lack ongoing care and group chart access | Observed workflow · Verified in GCP QA | Medium |
| [F-171](#f-171) | The Coach signature button crop obscured part of the label | Capture gap · Corrected in GCP QA | Low |
| [F-172](#f-172) | The first institutional addenda capture omitted the account-specific empty state | Capture gap · Corrected in GCP QA | Low |
| [F-173](#f-173) | A waitlist offer creates a request that still needs clinic confirmation | Documentation gap · Verified in GCP QA | High |
| [F-174](#f-174) | The pricing preview can open without a connected Accounting draft | Observed workflow · Verified in GCP QA | Low |
| [F-175](#f-175) | The professional directory checks type and brand while booking has its own checks | Observed workflow · Verified in GCP QA | Medium |
| [F-176](#f-176) | The coordinator can read Assessment library while a separate measure workspace is unavailable | Observed workflow · Verified in GCP QA | Low |
| [F-177](#f-177) | Corporate events was unavailable to the selected front desk account | Observed workflow · Verified in GCP QA | Medium |
| [F-178](#f-178) | Declining booking conditions is a separate step from appointment intake | Observed workflow · Verified in GCP QA | Medium |
| [F-179](#f-179) | The navigation crop for Nutrition summary included adjacent links | Capture issue · Corrected | Low |
| [F-180](#f-180) | The generic feedback address gives little guidance when no link is shown | Observed workflow · Verified in GCP QA | Low |
| [F-181](#f-181) | The signed-in catalog continuation still shows a Google icon | Observed workflow · Verified in GCP QA | Low |
| [F-182](#f-182) | The empty service catalog asks a signed-in adult to sign in | Observed workflow · Verified in GCP QA | Low |
| [F-183](#f-183) | The administrator MSE form records external review and the clinician reviews a narrative separately | Observed workflow · Verified in GCP QA | Medium |
| [F-184](#f-184) | Saved supervision setup leaves MFA enrollment as a separate step | Observed workflow · Verified in GCP QA | Medium |
| [F-185](#f-185) | An internal payout packet has separate admission, preparation and release steps | Observed workflow · Verified in GCP QA | Medium |
| [F-186](#f-186) | The co-sign review shows a proposed change and the saved requirement has its own readback | Observed workflow · Verified in GCP QA | Low |
| [F-187](#f-187) | The cropped catalog continuations cut off part of each button | Capture issue · Corrected | Low |
| [F-188](#f-188) | Institutional feedback can open before an individual session is eligible | Observed workflow · Verified in GCP QA | Low |
| [F-189](#f-189) | Specialty appointment notes can offer a save that the clinic then refuses | Observed workflow · Verified in GCP QA | High |
| [F-190](#f-190) | A tight crop of the specialty draft save hid the action behind its status text | Capture issue · Corrected | Low |
| [F-191](#f-191) | The adult record download and the administrator trust pack use different actions | Observed workflow · Verified in GCP QA | Medium |
| [F-192](#f-192) | To clear a brand age range, empty both fields and save | Observed workflow · Verified in GCP QA | Low |
| [F-193](#f-193) | A policy review can save a draft before any publication | Observed workflow · Verified in GCP QA | Medium |
| [F-194](#f-194) | A date-range preview and published professional hours have separate results | Observed workflow · Verified in GCP QA | Medium |
| [F-195](#f-195) | The professional sees biography review status while the administrator keeps the reviewed text | Observed workflow · Verified in GCP QA | Low |
| [F-196](#f-196) | Booking diagnostics can direct the front desk to staff-assisted guardian enrollment | Observed workflow · Verified in GCP QA | Medium |
| [F-197](#f-197) | Inquiries has separate actions for creating the inquiry and updating its status | Observed workflow · Verified in GCP QA | Low |
| [F-198](#f-198) | Headache score preparation and clinical publication belong to different roles | Observed workflow · Verified in GCP QA | Medium |
| [F-199](#f-199) | Retirement disables new headache score capture and preserves signed history | Observed workflow · Verified in GCP QA | Medium |
| [F-200](#f-200) | Pausing a diagnostic order set preserves existing signed orders | Observed workflow · Verified in GCP QA | Medium |
| [F-201](#f-201) | An incoming HMO referral is saved before any appointment is reserved | Observed workflow · Verified in GCP QA | Medium |
| [F-202](#f-202) | Missing authorization blocks HMO confirmation and keeps the exact hold active | Observed workflow · Verified in GCP QA | Medium |
| [F-203](#f-203) | HMO appointment confirmation is checked on the refreshed request board | Observed workflow · Verified in GCP QA | Low |
| [F-204](#f-204) | Booking channel review retains the draft before a separate publication | Observed workflow · Verified in GCP QA | Medium |
| [F-205](#f-205) | A contact-only service moves from online booking to the clinic contact section | Observed workflow · Verified in GCP QA | Medium |
| [F-206](#f-206) | Diagnostic controls and an HMO status message needed different screenshot crops | Capture issue · Corrected | Low |
| [F-207](#f-207) | Formulary preparation and publication use separate workspaces | Observed workflow · Verified in GCP QA | Medium |
| [F-208](#f-208) | The formulary review page can open with no available brands | Observed workflow · Verified in GCP QA | Medium |
| [F-209](#f-209) | The worksheet preview and worksheet preparation give different results | Observed workflow · Verified in GCP QA | Medium |
| [F-210](#f-210) | Statutory evidence readback masks the identifier and retains the revocation revision | Observed workflow · Verified in GCP QA | Medium |
| [F-211](#f-211) | Corporate event actions lead to a generic unavailable page for the checked coordinator | Observed workflow · Verified in GCP QA | Medium |
| [F-212](#f-212) | Corporate event scheduling and check-in link publication are separate actions | Observed workflow · Verified in GCP QA | Medium |
| [F-213](#f-213) | A reviewed corporate event charge can be withdrawn in a later revision | Observed workflow · Verified in GCP QA | Medium |
| [F-214](#f-214) | Focus markers crossed two corporate event action labels in the initial crops | Capture issue · Corrected | Low |
| [F-215](#f-215) | Evaluation intake uses one message for assignment or session verification | Observed workflow · Verified in GCP QA | Medium |
| [F-216](#f-216) | The psychometrician and lead psychologist draft different report sections | Observed workflow · Verified in GCP QA | Medium |
| [F-217](#f-217) | Evaluation signatures follow a specific order on the same report revision | Observed workflow · Verified in GCP QA | Medium |
| [F-218](#f-218) | Recording payment evidence leaves external settlement unverified | Observed workflow · Verified in GCP QA | High |
| [F-219](#f-219) | Payment corrections add a reversal and retain the original entry | Observed workflow · Verified in GCP QA | Medium |
| [F-220](#f-220) | Voiding an additional service removes it from the active total | Observed workflow · Verified in GCP QA | Medium |
| [F-221](#f-221) | Instrument approvals opens for an assigned tester without approval authority | Observed workflow · Verified in GCP QA | Medium |
| [F-222](#f-222) | Approving and retiring an instrument use the same record button | Observed workflow · Verified in GCP QA | Medium |
| [F-223](#f-223) | The turnaround report distinguishes restricted aggregate values and access | Observed workflow · Verified in GCP QA | Medium |
| [F-224](#f-224) | My schedule keeps upcoming assignments separate from client history | Observed workflow · Verified in GCP QA | Low |
| [F-225](#f-225) | Institutional counselor has two distinct ways to continue from My schedule | Observed workflow · Verified in GCP QA | Medium |
| [F-226](#f-226) | Confirmed lifestyle medicine schedule row lacks the ordinary Session notes link | Observed workflow · Verified in GCP QA | Medium |
| [F-227](#f-227) | The same shared care plan empty message follows two different states | Observed workflow · Verified in GCP QA | Medium |
| [F-228](#f-228) | Shared care plan tasks belong to the case manager’s coordination workflow | Observed workflow · Verified in GCP QA | Medium |
| [F-229](#f-229) | A confirmed specialty appointment does not grant shared care plan access | Observed workflow · Verified in GCP QA | Medium |
| [F-230](#f-230) | Specialty no-show has a coordinator decision and a separate clinical chart link | Observed workflow · Verified in GCP QA | Medium |
| [F-231](#f-231) | The checked sponsored lifestyle encounter opens to an access alert | Observed workflow · Verified in GCP QA | Medium |
| [F-232](#f-232) | A supervision request leaves its source note private by default | Observed workflow · Verified in GCP QA | Medium |
| [F-233](#f-233) | Supervisor feedback and the author’s acknowledgement are separate recorded changes | Observed workflow · Verified in GCP QA | Medium |
| [F-234](#f-234) | A saved physical observation can coexist with unavailable brand scoring | Observed workflow · Verified in GCP QA | Medium |
| [F-235](#f-235) | GASS selections depend on the item from the completed form | Observed workflow · Verified in GCP QA | Low |
| [F-236](#f-236) | A confirmed lifestyle appointment leaves ordinary note and history routes unavailable | Observed workflow · Verified in GCP QA | Medium |
| [F-237](#f-237) | A referral print link opens only for the exact issued revision | Observed workflow · Verified in GCP QA | Medium |
| [F-238](#f-238) | The adult portal confirms the decision separately from choosing it | Observed workflow · Verified in GCP QA | Medium |
| [F-239](#f-239) | The clinician sees the same declined status after withdrawal and initial decline | Observed workflow · Verified in GCP QA | Medium |
| [F-240](#f-240) | A served couples chart can still require current signature verification | Observed workflow · Verified in GCP QA | Medium |
| [F-241](#f-241) | The shared group narrative and each participant’s signed addendum have different views | Observed workflow · Verified in GCP QA | Medium |
| [F-242](#f-242) | Institutional profile save creates a snapshot for the selected visit | Observed workflow · Verified in GCP QA | Medium |
| [F-243](#f-243) | The counselor must refresh the institutional intake attachment status | Observed workflow · Verified in GCP QA | Medium |
| [F-244](#f-244) | Institutional intake has separate attachment and structured records | Observed workflow · Verified in GCP QA | Medium |
| [F-245](#f-245) | The coach is offered certificate issuance that the application refuses | Observed workflow · Verified in GCP QA | Medium |
| [F-246](#f-246) | Certificate permission field labels are difficult to separate from values | Observed workflow and capture gap · Verified in GCP QA | Low |
| [F-247](#f-247) | Controlled record access gives different levels of guidance by scope | Observed workflow · Verified in GCP QA | Medium |
| [F-248](#f-248) | Pausing recording authority leaves the exact external record in history | Observed workflow · Verified in GCP QA | Medium |
| [F-249](#f-249) | Controlled authorization saves with a generic acknowledgement | Observed workflow · Verified in GCP QA | Medium |
| [F-250](#f-250) | The controlled authority screenshot initially omitted the selected checkbox | Capture gap · Corrected in GCP QA | Low |
| [F-251](#f-251) | The appointment tracking button changes with the action | Observed workflow · Verified in GCP QA | Medium |
| [F-252](#f-252) | The appointment tracking confirmation omits the notification status | Observed workflow · Verified in GCP QA | Medium |
| [F-253](#f-253) | A generic Clinical history action implies prescription review for roles without that capability | Observed workflow · Verified in GCP QA | Medium |
| [F-254](#f-254) | A voucher can be applied before the portal gets its confirmation | Observed workflow · Verified in GCP QA | Medium |
| [F-255](#f-255) | Work email verification and a sponsored benefit claim have separate outcomes | Observed workflow · Verified in GCP QA | Medium |
| [F-256](#f-256) | A verified guardian case still needs a linked portal for the checked actions | Observed workflow · Verified in GCP QA | Medium |
| [F-257](#f-257) | A saved weekly lifestyle check-in becomes a history entry for that week | Observed workflow · Verified in GCP QA | Low |
| [F-258](#f-258) | The signed-out referrals operations entry opens staff sign-in | Observed workflow · Verified in GCP QA | Low |
| [F-259](#f-259) | The brand directory can appear in both a draft preview and a published page | Observed workflow · Verified in GCP QA | Low |
| [F-260](#f-260) | The signed-out home page and public brand directory use separate entries | Observed workflow · Verified in GCP QA | Low |
| [F-261](#f-261) | The voucher receipt needed a second screenshot after reload | Capture finding · Verified in GCP QA | Low |
| [F-262](#f-262) | The same Sign and save label records opposite issuer decisions | Observed workflow · Verified in GCP QA | Medium |
| [F-263](#f-263) | The encoding revocation reason lives above the current-designations list | Observed workflow · Verified in GCP QA | Medium |
| [F-264](#f-264) | A reviewer designation and access to the individual client are separate | Observed workflow · Verified in GCP QA | Medium |
| [F-265](#f-265) | Plain-text and structured prescription drafts reopen through different controls | Observed workflow · Verified in GCP QA | Medium |
| [F-266](#f-266) | Publishing brand setup leaves client access disabled | Observed workflow · Verified in GCP QA | Medium |
| [F-267](#f-267) | The administrator booking diagnostic sends a minor to a different staff workspace | Observed workflow · Verified in GCP QA | Medium |
| [F-268](#f-268) | Completion correction authority is recorded separately from clinical reviewer designation | Observed workflow · Verified in GCP QA | Medium |
| [F-269](#f-269) | Contract service mapping and volume draft previews have separate save actions | Observed workflow · Verified in GCP QA | Medium |
| [F-270](#f-270) | Learning Hub publication and signed-out visibility are separate checks | Observed workflow · Verified in GCP QA | Medium |
| [F-271](#f-271) | Direct appointment links show different messages for the same unlinked guardian account | Observed workflow · Verified in GCP QA | Medium |
| [F-272](#f-272) | Administrator-only payment workspaces look like broken links to the coordinator | Observed workflow · Verified in GCP QA | Medium |
| [F-273](#f-273) | Team invitation acceptance leaves a separate access review and grant | Observed workflow · Verified in GCP QA | Medium |
| [F-274](#f-274) | Saving institutional intake preparation leaves booking and clinical intake separate | Observed workflow · Verified in GCP QA | Medium |
| [F-275](#f-275) | Specialty report results can withhold paired measurements or ratings | Observed workflow · Verified in GCP QA | Low |
| [F-276](#f-276) | Visit-specific nutrition context and rule release authority use separate workflows | Observed workflow · Verified in GCP QA | Medium |
| [F-277](#f-277) | Reversing a payment flags the original statutory sale for finance review | Observed workflow · Verified in GCP QA | Medium |
| [F-278](#f-278) | Rule publication and retirement needed screenshots of the reopened release | Capture finding · Verified in GCP QA | Low |
| [F-279](#f-279) | Credential review reminds the administrator without changing appointment validity | Observed workflow · Verified in GCP QA | Low |
| [F-280](#f-280) | Pending responder MFA preparation leaves clinical roster activation separate | Observed workflow · Verified in GCP QA | Medium |
| [F-281](#f-281) | Integration status and workspace mapping review use separate screens | Observed workflow · Verified in GCP QA | Low |
| [F-282](#f-282) | Brand service examples and approved booking use distinct pages | Observed workflow · Verified in GCP QA | Low |
| [F-283](#f-283) | Anonymous event check-in and optional feedback are separate | Observed workflow · Verified in GCP QA | Low |
| [F-284](#f-284) | Verified specialty alone did not open the general assessment score change report | Observed workflow · Verified in GCP QA | Medium |
| [F-285](#f-285) | Evaluation report visibility follows feedback and release | Observed workflow · Verified in GCP QA | Low |
| [F-286](#f-286) | The sponsor directory opens a specific published period and keeps small groups protected | Observed workflow · Verified in GCP QA | Low |
| [F-287](#f-287) | The Clinic return keeps brand scope even when mappings are unavailable | Observed workflow · Verified in GCP QA | Medium |
| [F-288](#f-288) | Completing a specialty chart did not unlock the standard certificate author workspace | Observed workflow · Verified in GCP QA | Medium |
| [F-289](#f-289) | Saved brand client contact does not supply verified mobile or portal access | Observed workflow · Verified in GCP QA | Low |
| [F-290](#f-290) | The appointment format controls how many participants can be saved | Observed workflow · Verified in GCP QA | Low |
| [F-291](#f-291) | Institutional assessment history is available separately from approval and portability | Observed workflow · Verified in GCP QA | Medium |
| [F-292](#f-292) | HMO pricing visibility follows the current Accounting grant | Observed workflow · Verified in GCP QA | Low |
| [F-293](#f-293) | Signing a prepaid fee retry queues it before any new delivery attempt | Observed workflow · Verified in GCP QA | Medium |
| [F-294](#f-294) | Issued referral print access stayed with the author in the checked specialty handoffs | Observed workflow · Verified in GCP QA | Medium |
| [F-295](#f-295) | A released assessment remains under its designated reviewer | Observed workflow · Verified in GCP QA | Medium |
| [F-296](#f-296) | A staff-reviewed guardian case and child appointment form access are separate | Observed workflow · Verified in GCP QA | High |
| [F-297](#f-297) | Certificate link status answers whether issuance can be verified | Observed workflow · Verified in GCP QA | Low |
| [F-298](#f-298) | A zero triage count reflects the current signed designation | Observed workflow · Verified in GCP QA | High |
| [F-299](#f-299) | Encounter access can stop the lifestyle medicine certificate flow before signing | Observed workflow · Verified in GCP QA | Medium |
| [F-300](#f-300) | Institutional invitation acceptance starts brand access before clinical readiness | Observed workflow · Verified in GCP QA | Medium |
| [F-301](#f-301) | The checked crisis helpline desk opened under company administrator access | Observed workflow · Verified in GCP QA | High |
| [F-302](#f-302) | The institutional result remained under the designated psychologist after release | Observed workflow · Verified in GCP QA | Medium |
| [F-303](#f-303) | The confirmed in-house visit uses a different workflow from sponsored attendance | Observed workflow · Verified in GCP QA | Medium |
| [F-304](#f-304) | Prescription print was readable while medication reconciliation was unavailable | Observed workflow · Verified in GCP QA | Medium |

## 3. Findings and suggested follow-up

### F-001

**Export rendering** — Open · Engineering. Suggested priority: High.

Observed: Converted slide previews can omit persona labels, leading letters or words, and text at the left edge of images. The editable PowerPoint file and the text extracted from the converted PDF retain the content. Native Microsoft PowerPoint viewing remains unverified. In deck 926, the converted preview loses the leading R in Remove on slide 3 and the leading C in Continue on slide 6.

Reader or process impact: Readers can lose instructions in a converted presentation.

Suggested next action: Reproduce with the linked decks, compare original images and text extraction, investigate the shared conversion/template path, and verify actual target viewers. Use browser HTML or printable PDF meanwhile.

Evidence: [recorded guide or source](personas/50-company-administrator-self-pay-plans.md#18-export-rendering-limitation).

### F-002

**Repeated-image preview** — Open root cause · Engineering. Suggested priority: High.

Observed: Some earlier converted result slides omitted or reduced repeated consecutive illustrations. Individual decks use separately captured or explicitly labeled alternative illustrations; the shared root cause is not established. In Counselor deck 981, an initial converted raster omitted the Clinical history image on slide 2. The editable deck and both PDFs contain the image. A second raster renderer showed it.

Reader or process impact: A technically valid presentation relationship does not establish a visible result.

Suggested next action: Test repeated identical pixels as well as repeated paths, and verify all result slides after a shared fix. Preserve the difference between an illustration and actual after-state evidence.

Evidence: [recorded guide or source](CHANGELOG.md).

### F-003

**Secondary text size** — Open · Design/documentation. Suggested priority: Medium.

Observed: Some prerequisites and secondary form or review text are small at slide scale. The complete review images in decks 935 and 938 are examples. Original images are linked for closer inspection. The report walkthroughs in decks 1100, 1102, and 1104 needed a wider month filter and results table during visual QA. The session note draft guides also show very small version labels on slides when the source capture spans the full history width. The original images retain the labels.

Reader or process impact: Readers may need to zoom to follow a step.

Suggested next action: Set a readable minimum at the intended viewing size, shorten repetitive prerequisites, and add focused detail crops where necessary.

Evidence: [recorded guide or source](personas/51-company-administrator-membership-draft-reviews.md#9-export-rendering-limitation). [Session note draft examples](manuals/03-clinical-workflows-and-prescribing.md#checked-starting-and-revising-session-note-drafts).

### F-004

**Enlarged controls** — Open · Design/documentation. Suggested priority: Medium.

Observed: Some enlarged native buttons and cropped controls appear soft. The Psychiatrist Clinical history guide, deck 1006, visibly softens the enlarged Session notes link on slide 4. The close-up Run report buttons in decks 1100, 1102, and 1104 also appear soft in presentation previews.

Reader or process impact: Enlargement can reduce visual clarity without adding context.

Suggested next action: Use size limits and pair a contextual view with a focused native detail; avoid treating a larger raster as higher resolution.

Evidence: [recorded guide or source](personas/51-company-administrator-membership-draft-reviews.md#9-export-rendering-limitation).

### F-005

**Long headings and summary copy** — Open · Documentation. Suggested priority: Medium.

Observed: Tight long headings, awkward summary grammar/acronym casing and repeated prerequisites remain recorded.

Reader or process impact: The action or next step can be harder to scan.

Suggested next action: Review all deck titles, step headings and summary sentences during the official final review; preserve exact interface labels where needed.

Evidence: [recorded guide or source](personas/50-company-administrator-self-pay-plans.md#18-export-rendering-limitation).

### F-006

**Summary illustration meaning** — Open · Solutions/documentation. Suggested priority: Medium.

Observed: Some summary slides reuse an entry heading or another explicitly labeled illustration rather than an after-state. The Coach and Psychiatrist reopen guides show the verified saved state on the result slide. Their summary slides repeat the earlier Saved. message or the Session notes heading.

Reader or process impact: Readers may mistake illustrative context for evidence of a completed action.

Suggested next action: Label illustrations consistently and use actual checked results when available. Do not infer a saved outcome from a reused entry image.

Evidence: [recorded guide or source](CHANGELOG.md).

### F-007

**Partial label formatting** — Open · Engineering/documentation. Suggested priority: Low.

Observed: Generated room-guide prose contains **Cancel**ling because the interface-label formatter matches part of a longer word. The persona manual correction does not establish a shared formatter fix.

Reader or process impact: Formatting suggests a label where there is only ordinary prose.

Suggested next action: Use word boundaries centrally and inspect earlier generated prose before regenerating affected exports.

Evidence: [recorded guide or source](decks/persona-features/0757-company-administrator-cancel-an-unsent-room-draft-and-reopen-a-blank-editor.md).

### F-008

**Correction walkthrough mismatch** — Resolved in this update · Documentation. Suggested priority: Medium.

Observed: Decks 926 and 932 previously stopped at validation although their titles promised correction. They now continue to actual duplicate-row removal or corrected unsent policy inputs.

Reader or process impact: A standalone reader previously had to find the next guide to complete the promised correction.

Suggested next action: Keep the actual correction and resulting check in the same short deck; keep later save/sign actions separate.

Evidence: [recorded guide or source](personas/50-company-administrator-self-pay-plans.md).

### F-009

**Missing membership detail images** — Resolved in this update · Documentation. Suggested priority: Medium.

Observed: Learning checkbox states and complete membership review terms were missing from the earlier detail pictures. Thirty new native captures include these details and distinct unsent combinations.

Reader or process impact: Important included/excluded terms were not independently visible in the earlier close-ups.

Suggested next action: Retain the separate-exercise label on supplemental images and the original saved-result evidence. Add equivalent details for later meaningful combinations.

Evidence: [recorded guide or source](personas/51-company-administrator-membership-draft-reviews.md).

### F-010

**Annual cadence versus monthly benefits** — Observed · Solutions decision requested. Suggested priority: Medium.

Observed: The annual draft review still labels included check-ins as monthly. No collection, renewal or benefit calculation is demonstrated.

Reader or process impact: Users may assume cadence and benefit allowance use the same period.

Suggested next action: Confirm the intended commercial model and make both periods explicit in the editor, review and client-facing terms. This is a design question, not a proven calculation defect.

Evidence: [recorded guide or source](personas/51-company-administrator-membership-draft-reviews.md#5-review-an-unsent-annual-membership-and-its-monthly-benefit-labels).

### F-011

**Unlimited access wording** — Observed · Solutions decision requested. Suggested priority: Medium.

Observed: Unlimited 24/7 access is selectable as a catalog term; the checked unsent example establishes no issuer readiness, staffing, actual availability or granted benefit.

Reader or process impact: A catalog label can be read as a current service promise.

Suggested next action: Review whether readiness and activation context should be visible alongside the term. Check actual entitlement and admission flows separately before promising availability.

Evidence: [recorded guide or source](personas/51-company-administrator-membership-draft-reviews.md#4-review-an-unsent-monthly-membership-with-an-unlimited-helpline-term).

### F-012

**Review versus save and entitlement** — Observed boundary · Solutions/documentation. Suggested priority: Medium.

Observed: Review plan is local and separate from Confirm save; saved catalog terms are also separate from purchases, funded membership and usable benefits.

Reader or process impact: Users can mistake a review or saved product definition for client access.

Suggested next action: Keep explicit unsent/saved states and link the next purchase/funding/admission step when it is available and verified.

Evidence: [recorded guide or source](FAQ.md#does-review-plan-save-a-membership-or-grant-benefits).

### F-013

**Unsent draft retention and reload** — Observed boundary · Solutions decision requested. Suggested priority: Medium.

Observed: Program verification can retain local inputs while browser Reload clears them. Returning from a membership review also retains only the local draft.

Reader or process impact: Users may assume draft persistence or recovery that was never demonstrated.

Suggested next action: Agree a consistent draft-retention policy; consider clear unsaved-state and discard guidance. Verify reload, navigation and account-change behavior separately.

Evidence: [recorded guide or source](FAQ.md#why-does-program-verification-retain-my-draft-while-browser-reload-clears-it).

### F-014

**Default policy versus signed record** — Observed · Solutions decision requested. Suggested priority: Medium.

Observed: Initial Restore credit has policy revision zero and no previous signature. A later signed Restore credit record is a different state.

Reader or process impact: A default treatment may look like an independently signed policy.

Suggested next action: Consider a visible default/not-yet-signed distinction and exact plan-revision context; preserve separate signed actor/reference evidence.

Evidence: [recorded guide or source](personas/50-company-administrator-self-pay-plans.md).

### F-015

**Selection context missing from illustration** — Open capture follow-up · Documentation. Suggested priority: Medium.

Observed: The earlier Company location creation guide instructs native-verified brand selection while its entry illustration is an Add location heading.

Reader or process impact: A new reader may need a contextual view of which brand/site is selected.

Suggested next action: Capture the actual selector/context in the next appropriate synthetic exercise and keep its account/scope provenance clear.

Evidence: [recorded guide or source](personas/28-company-locations.md).

### F-016

**Browser confirmation not pictured** — Open capture limitation · Documentation. Suggested priority: Low.

Observed: The brand-program retirement confirmation is observed and accepted but is not pictured.

Reader or process impact: The confirmation stage is described without a matching native image.

Suggested next action: Investigate a supported native-dialog capture. Until captured, keep the omission explicit and do not fabricate or reconstruct the dialog.

Evidence: [recorded guide or source](personas/49-company-administrator-brand-programs.md).

### F-017

**Generic dynamic-action inventory** — Observed · Engineering/documentation. Suggested priority: Medium.

Observed: The source inventory uses a generic Record approval label while assessment review actions have distinct clinical, scoring and safety meanings. Those variants are documented separately.

Reader or process impact: A static control inventory can hide meaningful persona/feature combinations.

Suggested next action: Inventory dynamic label/type/state combinations and preserve distinct workflows rather than treating one button string as exhaustive coverage.

Evidence: [recorded guide or source](personas/44-psychotherapist-assessment-reviews.md).

### F-018

**Placeholder versus stored rules** — Observed · Solutions decision requested. Suggested priority: Medium.

Observed: A new assessment v2 can show an empty scoring editor placeholder; it does not carry saved scoring or reviews from v1, even when an edition label is retained.

Reader or process impact: Readers may mistake a placeholder or retained label for copied configuration.

Suggested next action: Review placeholder and version wording; keep stored draft version, source edition and scoring definition version visually distinct.

Evidence: [recorded guide or source](personas/41-company-administrator-assessment-rights.md).

### F-019

**Unverified variations and missing options** — Open verification backlog · Solutions/engineering. Suggested priority: High.

Observed: The current coverage plan has no pending candidates. Guide notes and findings identify the prerequisites and scope of each checked case, including additional or exceptional paths that still warrant separate verification.

Reader or process impact: Unverified assumptions can become misleading documentation or accidental scope expansion.

Suggested next action: Review the coverage and observation ledgers, prioritize business-critical gaps, and verify exact role, prerequisites, state and outcome before calling a missing control a defect.

Evidence: [recorded guide or source](decks/persona-features/coverage.csv).

### F-020

**Accessibility and translation coverage** — Open verification limitation · Design/documentation. Suggested priority: Medium.

Observed: The older accessibility statement records dated checks, raster-image limitations and translations awaiting native-speaker review. It is not an accessibility certification for the expanded library.

Reader or process impact: Historic counts or translation status can be mistaken for a current whole-library audit.

Suggested next action: Refresh accessibility checks for the completed library and retain human translation review as a distinct task.

Evidence: [recorded guide or source](ACCESSIBILITY.md).

### F-021

**Saved targets in a draft editor preview** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. The native quantitative preview shows the saved D1 target of 37 while the editor holds an unsent value of 41. Closing the preview restores the editor with 41.

Reader or process impact. Someone previewing a changed target may expect their current input to appear in the report.

Suggested next action. Show that the preview uses saved targets. Consider an unsent-edit indicator beside the preview control and keep the editor draft intact on close.

[Evidence](personas/52-company-administrator-institutional-workplan.md).

### F-022

**Workplan browser confirmation evidence** · Open capture follow-up · Documentation. Suggested priority Low.

Observed. Refresh workplan opens a browser confirmation when edits are unsent. Dismiss keeps 41 and accept reloads the saved 37. The captured images show the control and both editor states. The confirmation itself is still unpictured.

Reader or process impact. A reader has to rely on the written prompt to recognize the discard decision.

Suggested next action. Capture the native dialog from the synthetic exercise when the browser can include it in an export. Keep the resulting editor states linked to each choice.

[Evidence](personas/52-company-administrator-institutional-workplan.md).

### F-023

**Assessment confirmation error wording** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. In the checked retirement attempt, a Company administrator types a mismatched confirmation and sees You are not authorized for this assessment action. The original version remains Active and the company-wide grant remains valid.

Reader or process impact. The user may ask for a role change when correcting the confirmation is the relevant action.

Suggested next action. Review whether an eligible actor can receive a field-specific indication for an invalid confirmation. Keep access-denial messages appropriately scoped.

[Evidence](personas/48-company-administrator-assessment-publication.md).

### F-024

**Cancellation override clearing and inheritance** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. Saving an empty service cancellation rule list retains a versioned service override with manual review. The checked editor has no demonstrated action to return the service to brand inheritance.

Reader or process impact. A reader clearing the last rule may expect brand rules to apply again.

Suggested next action. Clarify the saved empty override and inherited states next to Service scope. Evaluate an explicit restore-inheritance action with its own review and audit trail.

[Evidence](personas/32-company-cancellation-policies.md#7-clear-service-rules-while-retaining-the-saved-override).

### F-025

**Whitespace-only assessment review evidence** · Open capture limitation · Documentation. Suggested priority Low.

Observed. Five spaces in the source/rights reference look blank in the screenshot. The verification evidence records the entered whitespace and the native rejection.

Reader or process impact. A still image cannot establish the input variation on its own.

Suggested next action. Explain the exact whitespace case in the step text and link the resulting validation image. Consider field-level feedback for whitespace-only entries.

[Evidence](personas/41-company-administrator-assessment-rights.md).

### F-026

**Saved evidence and withheld annual totals** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. Field and report records appear as Delivered or Submitted while D8 and D9 stay Withheld for privacy. A workshop designation without attendance evidence leaves D5 withheld.

Reader or process impact. A reader may see the saved card and expect its annual actual to update immediately.

Suggested next action. Keep the individual status and annual total visible as separate checks. Explain which evidence is still required before a total can be shown.

[Evidence](personas/53-company-administrator-institutional-workplan-registers.md#11-scope-of-the-evidence).

### F-027

**Different actions after voiding a workplan record** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. A voided report still offers Restore submission. The voided field intervention card has no edit or restore action. An eligible voided workshop offers Revise.

Reader or process impact. An operator moving between registers may expect each voided record to offer the same recovery path.

Suggested next action. Make the available recovery choices clear before confirming the void and explain what happens to the retained history.

[Evidence](personas/53-company-administrator-institutional-workplan-registers.md).

### F-028

**Report period and Manila submission year** · Observed · Design/documentation. Suggested priority Medium.

Observed. A December monthly report and the October-to-December quarterly report both appear under the following year because they were submitted in January Manila time.

Reader or process impact. Someone looking under the period year may miss a saved record and attempt to create it again.

Suggested next action. Show the period and submission year together and consider linking to the matching submission year when it differs from the period.

[Evidence](personas/53-company-administrator-institutional-workplan-registers.md#11-scope-of-the-evidence).

### F-029

**Fixed report slot during correction** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. Correct submission locks the original cadence and reporting period while allowing a revised submission time.

Reader or process impact. An operator who selected the wrong period may expect to correct it in place.

Suggested next action. Explain the locked slot in the correction form and verify a supported recovery for an incorrect period, including whether it requires voiding and creating a new record.

[Evidence](personas/53-company-administrator-institutional-workplan-registers.md).

### F-030

**Configured contact email omitted from brand preview** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. The administrator-only preview shows the saved address and phone. The configured Public contact email appears in the profile editor and is omitted from that preview. Visitor behavior remains unchecked.

Reader or process impact. An administrator trying to verify all public contact fields may think that the email was never saved.

Suggested next action. Confirm which fields the preview is meant to represent. If it intentionally omits email, explain that scope where the email is entered and in the preview.

[Evidence](personas/25-company-brand-profiles.md#4-inspect-an-administrator-only-brand-profile-preview).

### F-031

**Accessible theme sample during an invalid color edit** · Observed · Design decision requested. Suggested priority Medium.

Observed. The 1.00:1 contrast example shows an Accessible alternative preview while Save theme stays disabled. Applying the suggestion changes the editable values. Closing before saving discards the change.

Reader or process impact. An operator may infer from the readable sample that the selected color already passes the contrast check.

Suggested next action. Check whether the warning and alternative label are clear together. Explain when a suggestion affects the selected fields and when a save updates the brand.

[Evidence](personas/26-company-brand-themes.md#2-correct-an-unsent-low-contrast-brand-color-and-discard-it).

### F-032

**Existing location locked to its brand** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. The Brand field is disabled when editing an existing location. The walkthrough verifies name and time zone edits within the original brand.

Reader or process impact. An administrator correcting a location created under the wrong brand may look for a move action in this editor.

Suggested next action. Confirm the intended correction or move workflow, explain the scope lock in the editor, and separately verify the effect on linked bookings if a move is supported.

[Evidence](personas/28-company-locations.md#4-update-a-company-locations-name-and-timezone-while-retaining-its-code).

### F-033

**Existing room locked to its physical location** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. Location is disabled in the existing-room editor. The checked rename stays within the same physical location.

Reader or process impact. An administrator moving a real room assignment may need to know how to correct its location and handle linked appointments.

Suggested next action. Document the allowed correction path and verify linked appointments and availability before presenting any move or replacement as supported.

[Evidence](personas/29-company-rooms.md#4-rename-an-active-room-and-check-the-saved-name).

### F-034

**Restored submission card still says Correction** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. The restore returned the report to Submitted and showed Report submission restored. The card still displays Correction and looks identical to the earlier corrected card.

Reader or process impact. After the success message disappears, the card alone cannot show whether a restore occurred.

Suggested next action. Clarify what the card label describes. Consider adding a history entry or visible timestamp for the restore if an administrator needs durable confirmation.

[Evidence](assets/screenshots/short-guides/company-workplan-registers-reportrestore-saved-2026-12-01.png).

### F-035

**Workplan register entry controls pictured without surrounding context** · Resolved for the two entry guides · Documentation. Suggested priority Low.

Observed. The entry slides for the first field intervention and monthly report use heading-only images. The quarterly guide shows the report action as a separate close-up. The field intervention entry action has no dedicated image in this batch.

Reader or process impact. A reader can identify the register by its heading but may still need help locating the action within the full workplan page.

Suggested next action. Both guides now show the register heading and entry button together. The illustrations use a separate synthetic brand. Use the guide text to confirm the intended brand and year before entering a record.

[Evidence](personas/53-company-administrator-institutional-workplan-registers.md#1-record-a-completed-field-intervention-in-the-workplan).

### F-036

**Duplicate persona guide document ID** · Resolved · Documentation. Suggested priority Medium.

Observed. Persona Guide 53 initially carried MHD-PER-52 in its header. Its register row already assigned MHD-PER-53.

Reader or process impact. Duplicate document IDs make the reference ambiguous during review and indexing.

Suggested next action. Corrected the header to MHD-PER-53. The two persona guide IDs and their exact register paths now match.

[Evidence](personas/53-company-administrator-institutional-workplan-registers.md).

### F-037

**Printed report retains the preview title** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. Both checked browser-generated A4 PDFs retain Quantitative workplan preview in the heading.

Reader or process impact. A person receiving the printout may interpret it as a draft and ask whether it represents the saved workplan.

Suggested next action. Decide whether the print heading should identify a saved workplan and retain its brand, year and timestamp.

[Evidence](personas/54-company-administrator-institutional-workplan-print.md#3-scope-of-the-evidence).

### F-038

**Browser print destination and paper choices** · Open capture limitation · Documentation. Suggested priority Low.

Observed. The app action invokes browser printing. The synthetic checks include the app control, print-media view and two emitted A4 PDFs. The browser’s printer or destination picker remains uncaptured.

Reader or process impact. Someone learning where to choose a printer or file will see an app example and the result without the browser control in between.

Suggested next action. Capture the actual chooser on a supported browser before adding browser-specific selection steps. Label the specific browser and paper size.

[Evidence](personas/54-company-administrator-institutional-workplan-print.md#3-scope-of-the-evidence).

### F-039

**Wrapped status labels in the A4 workplan printout** · Observed · Design decision requested. Suggested priority Low.

Observed. In the checked A4 output, the Actual column wraps Withheld for privacy and Not started across lines. All nine labels remain present in each PDF.

Reader or process impact. Dense rows take more effort to scan when comparing the current and future years.

Suggested next action. Review the printable column widths and row spacing at the intended paper sizes. Preserve all labels and row associations if the layout changes.

[Evidence](personas/54-company-administrator-institutional-workplan-print.md#3-scope-of-the-evidence).

### F-040

**Roster file field clears after staging** · Observed · Design decision requested. Suggested priority Medium.

Observed. After a valid CSV stages six entries, the file field clears the selected filename and the entries-ready message remains.

Reader or process impact. An administrator may think the upload did not take effect or may lose track of which prepared file is under review.

Suggested next action. Consider showing a safe filename or clear staged-file indicator alongside the entry count. Keep private file contents out of the display.

[Evidence](assets/screenshots/short-guides/company-institutional-roster-training-csv-ready-2026-12-01.png).

### F-041

**CSV-only back label on a workbook preview** · Observed · Design decision requested. Suggested priority Low.

Observed. A valid XLSX preview offers Choose another CSV. Selecting it returns to the inputs that accept CSV or XLSX.

Reader or process impact. An administrator may infer that corrections after a workbook preview must use CSV.

Suggested next action. Use a file-neutral label that reflects the accepted formats.

[Evidence](assets/screenshots/short-guides/company-institutional-roster-training-xlsx-back-control-2026-12-01.png).

### F-042

**Population default on an unapplied roster** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. The selected brand has no applied roster. The editor displays 4,000 in Employee population before any roster is staged.

Reader or process impact. Someone may read the starting value as a confirmed population for that brand.

Suggested next action. Label the value as a starting default and consider requiring a deliberate population review before apply.

[Evidence](assets/screenshots/short-guides/company-institutional-roster-training-open-inputs-2026-12-01.png).

### F-043

**Previously linked workshop reopens with an empty code field** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. After the checked workshop records attendance evidence, Revise opens with Approved roster codes blank. Closing the editor leaves the saved evidence intact. Saving the blank revision was outside the exercise.

Reader or process impact. A person correcting the reason may assume the previous links will carry forward.

Suggested next action. Clarify what a blank field means for a new revision and verify whether a reason-only correction can preserve links without exposing identifiers.

[Evidence](assets/screenshots/short-guides/company-institutional-roster-training-revise-blank-existing-2026-12-01.png).

### F-044

**Roster links, reach and workplan deliveries** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. The roster preview reports five linked entries. The saved roster’s Employees reached is withheld. The roster-backed workshop subsequently records one training delivery in D5.

Reader or process impact. Readers may expect the linked entry count to match reach or the training delivery count.

Suggested next action. Keep the three measures labeled with what each counts. Link the definition near the summary and explain why a measure can remain withheld.

[Evidence](personas/55-company-administrator-institutional-roster-training.md#8-scope-of-the-evidence).

### F-045

**Singular staged roster status** · Observed · Design decision requested. Suggested priority Low.

Observed. The valid one-entry workbook shows 1 entries ready for preview.

Reader or process impact. The status is understandable but appears grammatically incorrect for a single entry.

Suggested next action. Use singular and plural status text for the staged count.

[Evidence](assets/screenshots/short-guides/company-institutional-roster-training-xlsx-ready-2026-12-01.png).

### F-046

**Intake follow-up inventory lists an action under Clinical history** · Observed · Solutions and documentation. Suggested priority Medium.

Observed. The generated Coach task inventory lists Add follow-up to SOAP draft under Clinical history. The checked client history offers read-only intake and session notes references. The matching assigned appointment provides the composer. The Counselor check also found the intake follow-up action in the assigned appointment and absent from Clinical history. The Psychotherapist and Psychologist checks found the same read-only history boundary. Each assigned appointment provided the composer. The Psychiatrist run likewise found read-only intake in Clinical history and the composer only in the assigned appointment. The Institutional counselor check found the composer in the confirmed visit reached from IHC Today and read-only intake in Clinical history.

Reader or process impact. A Coach starting from the inventory can look for an action on a page where it is absent.

Suggested next action. Keep the inventory route-specific. Consider clearer instructions in Clinical history for reaching an appropriate assigned appointment.

[Evidence](personas/56-coach-intake-followup.md#7-find-where-to-add-intake-follow-up-from-clinical-history).

### F-047

**Inserting follow-up leaves the appointment draft unsaved** · Observed · Design decision requested. Suggested priority Medium.

Observed. Add follow-up to SOAP draft updates the selected note section locally. Source insertions made no note save. In a separate interpretation exercise, Save current draft returned a successful response and the screen showed Saved. In a Counselor exercise, four insertions preceded one explicit save. A separate read verified the stored wording. The Psychotherapist and Psychologist runs also recorded one explicit save each after local insertion. The later Coach and Psychiatrist exercises each recorded one explicit save and verified the stored draft separately. The Institutional counselor also verified one explicit save and the stored wording after a full reload.

Reader or process impact. A Coach can complete the insertion and leave before storing the draft.

Suggested next action. Keep the unsaved state and the next save control visible together. Preserve explicit review before saving.

[Evidence](assets/screenshots/short-guides/coach-intake-followup-save-label-message-2026-12-01.png).

### F-048

**Uninserted follow-up blocks saving other SOAP edits** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. With SOAP edits present, text in the composer without an information source disables Add follow-up to SOAP draft and Save current draft. Clear uninserted follow-up removes that pending text and keeps earlier SOAP edits.

Reader or process impact. A Coach who wants to save unrelated edits must complete or discard the pending follow-up first.

Suggested next action. Decide whether the blocking behavior is intended. If it is, keep the missing source and the insert and clear choices easy to find from the save status.

[Evidence](assets/screenshots/short-guides/coach-intake-followup-clear-save-status-2026-12-01.png).

### F-049

**Insertion confirmation and draft-save button use different labels** · Observed · Design decision requested. Suggested priority Low.

Observed. The insertion confirmation mentions Save draft or Save changes. The note editor has its own Save draft button. The save bar in the checked first-save workflow says Save current draft.

Reader or process impact. A Coach reading the sticky save bar may be unsure whether its control and the editor button perform the same save.

Suggested next action. Align the language across both controls and verify the corresponding message for changes to previously saved drafts.

[Evidence](personas/56-coach-intake-followup.md#6-save-an-appointment-draft-after-adding-and-reviewing-intake-follow-up).

### F-050

**Desktop roster file picker remains uncaptured** · Open capture limitation · Documentation. Suggested priority Low.

Observed. The GCP browser exercise supplied synthetic CSV and XLSX files directly to the roster file control. The guide shows the app before file selection and the resulting staging or validation state. The operating-system picker itself remains uncaptured.

Reader or process impact. A first-time administrator may need help locating the prepared roster file or knowing what happens if the picker is closed.

Suggested next action. Capture opening and cancelling the desktop picker with a dedicated synthetic folder. Check keyboard focus on return and document relevant browser or operating-system differences.

[Evidence](personas/55-company-administrator-institutional-roster-training.md#8-scope-of-the-evidence).

### F-051

**Intermittent note workspace stalls in GCP captures** · Open QA investigation · Engineering. Suggested priority Medium.

Observed. Early synthetic capture runs stalled at different points. One showed the appointment workspace without SOAP fields before typing. Another had a successful note read and verified an Objective insertion, then stalled later at the source selector. A run that attempted the save after recapturing controls reported a browser TypeError before a write response. Another browser page crashed before the note list could load.

Reader or process impact. A later uninterrupted Coach run exercised all four sources, a single save and a full reload. The capture stalls still need a reproducibility check in ordinary browser use.

Suggested next action. Repeat the entire sequence in a synthetic appointment. Capture scope and workspace state as soon as the controls disappear and determine whether this occurs outside the capture harness.

[Evidence](personas/56-coach-intake-followup.md#9-scope-of-the-evidence).

### F-052

**Sticky save bar overlaps early close-up captures** · Observed · Capture and design review. Suggested priority Low.

Observed. In some wide-viewport captures, the Save status bar overlapped the information source, destination hint or clear button after the capture tool positioned the control. The published images were checked for correct content. The first MSE narrative captures also showed the save bar over the add-to-SOAP button. A fresh centered capture showed the intended control.

Reader or process impact. An obscured image can point readers to the save status instead of the control they need. Ordinary scroll and keyboard behavior at the same size remain unchecked.

Suggested next action. Check focused source and clear controls at the affected viewport and browser zoom levels. Verify that the sticky bar leaves each focused control visible.

[Evidence](personas/56-coach-intake-followup.md#9-scope-of-the-evidence).

### F-053

**Full page reload stalls after a confirmed synthetic save** · Open QA investigation · Engineering. Suggested priority Medium.

Observed. One interpretation exercise returned a successful save and showed Saved. The workspace then stayed in a loading state after a full browser reload. The note list returned a successful response before the full reload. A later Coach exercise reopened version 1 after a full browser reload and verified the stored wording matched the version before reload. The Psychiatrist, Counselor, Psychotherapist and Psychologist exercises also retained the stored wording and version. The earlier stalled attempt remains evidence for investigating the cause and frequency of delays.

Reader or process impact. The save confirmation and a subsequent page load are separate outcomes. A stalled reload can leave a Coach unsure whether to retry the save.

Suggested next action. Check reloads after a confirmed save with synthetic data under delayed reads. Verify how the UI reports a delayed read and how users can check saved state before repeating a write.

[Evidence](personas/56-coach-intake-followup.md#9-scope-of-the-evidence).

### F-054

**Preliminary sign-in capture interrupts Counselor QA** · Observed · Capture harness follow-up. Suggested priority Low.

Observed. Two synthetic runs stopped during preliminary staff setup after producing a mobile sign-in capture. A focused run omitted the two preliminary sign-in images, passed native sign-in and MFA, then recorded a browser crash at the assigned appointment. Two later runs passed with temporary browser storage held in memory.

Reader or process impact. A capture-stage failure can delay documentation of the Counselor workflow. The two incomplete runs do not establish a sign-in defect in ordinary use.

Suggested next action. Collect the exact screenshot or browser error in a dedicated QA capture run. Keep sign-in evidence separate from intake flow captures.

[Evidence](personas/57-counselor-intake-followup.md#9-scope-of-the-evidence).

### F-055

**Fixed appointment type in older clinical QA fixture** · Corrected in the QA capture · Engineering. Suggested priority Medium.

Observed. The first Psychologist capture stopped before the appointment opened. The older fixture created a Psychotherapist appointment for the synthetic Psychologist, and the booking check reported a qualification interval error. The corrected fixture created the requested type and asserted the appointment and calendar slot matched the account.

Reader or process impact. A fixture mismatch can look like a qualification problem and delay proof for the requested role.

Suggested next action. Use the role-aware appointment setup in new role tests. Verify that the fixture type matches the intended role before testing browser actions.

[Evidence](personas/59-psychologist-intake-followup.md#9-scope-of-the-evidence).

### F-056

**Lifestyle medicine booking has no general intake follow-up entry** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. The synthetic Lifestyle medicine physician had a reviewed specialty credential valid through the assigned confirmed visit and no other qualification. My schedule showed the visit without a Session notes link. Client clinical history showed no assigned client relationships. The candidate inventory listed intake follow-up under both paths.

Reader or process impact. A physician can see the booked visit and still be unable to find a route to add an intake follow-up. The mismatch can send staff to the wrong workspace or make them think the client record is missing.

Suggested next action. Confirm the intended way for this specialty to receive intake context and record follow-up. If the separation is intended, surface the supported route or the access prerequisite near the appointment and correct the task inventory.

[Evidence](personas/61-lifestyle-medicine-physician-intake-followup.md#3-scope-of-the-evidence).

### F-057

**Pending institutional visits have no session-notes link** · Observed · Solutions and design. Suggested priority Low.

Observed. IHC Today listed the assigned pending visit as Awaiting confirmation without Open session notes. After the clinic confirmed the same visit, Open session notes appeared and led to that appointment.

Reader or process impact. A counselor who sees the visit before it is confirmed may look for the missing action or open a different visit.

Suggested next action. Make the confirmation dependency and the expected follow-up action clear in the pending row. Verify that the guidance still fits the calendar at narrow widths and with keyboard navigation.

[Evidence](assets/screenshots/short-guides/ihc-professional-intake-followup-ihc-awaiting-confirmation-2026-12-02.png).

### F-058

**Capture dates crossed midnight in Philippine Time** · Resolved for the identified captures · Documentation. Suggested priority Low.

Observed. The 37 Lifestyle medicine and Institutional counselor labels were corrected to Philippine Time before publication. A follow-up check matched 90 earlier intake screenshots to their archive timestamps and image hashes. It corrected 61 Coach, Psychiatrist and Psychologist labels to 2 December. The remaining 29 matched their existing 1 December label.

Reader or process impact. A reader comparing walkthrough evidence with the release record can attribute a screenshot to the wrong local date.

Suggested next action. Derive future capture labels from the capture timestamp in the timezone named in the caption.

[Evidence](CHANGELOG.md#2-december-2026-intake-screenshot-date-reconciliation).

### F-059

**Password setup and team invitation review have different prerequisites** · Observed · Solutions and design. Suggested priority Medium.

Observed. The clinic team invitation offered email and password setup. The synthetic recipient verified the invited mailbox, saved a password and completed required verification. Review invitation scope then returned an unavailable message that referred to an exact invited Google account or a new invitation. The password-only account had no staff grant and no acceptance action.

Reader or process impact. A new user can complete the password setup and still be unsure how to continue staff access review. A saved password and a reviewed invitation are separate results.

Suggested next action. Clarify which invitation steps support a password-only account. Explain the next access-review step for that account and when to use an invited Google identity or a separate professional invitation.

[Evidence](personas/63-invited-staff-password-entry.md#3-scope-of-the-evidence).

### F-060

**Invited staff captures lacked a standard gallery filter** · Resolved · Documentation. Suggested priority Low.

Observed. The first gallery export used the capture provenance label Invited staff member, Philippine Time as the filter value. The catalogue had no separate persona entry. Adding the invited staff role label made its captures available under Invited staff member.

Reader or process impact. A reader using the same role name as the deck library could miss the invited staff captures.

Suggested next action. Check each newly documented role in the screenshot gallery and keep timezone information in the capture caption.

[Evidence](CHANGELOG.md#2-december-2026-staff-invitation-and-password-recovery).

### F-061

**Generic authenticator links return to the schedule without explanation** · Observed · Engineering and Solutions. Suggested priority Medium.

Observed. In separate signed-in synthetic Coach and Counselor sessions, opening either /mfa/setup or /mfa/verify returned to My schedule. The tested accounts did not require an authenticator. The browser showed no setup form, verification input or status explaining the redirect. Separate Psychologist, Psychotherapist, and Psychiatrist sessions with no additional duties showed the same destination and absence of a verification prompt. The verified Lifestyle medicine physician and Institutional counselor accounts also returned to My schedule without a new prompt.

Reader or process impact. A person sent a generic identity link may see the schedule and wonder whether setup ran, the link expired or the account policy differs.

Suggested next action. Confirm whether staff should share the generic links. Make the destination explain that no setup or verification is pending when direct links redirect, or guide the person to the policy-specific entry point.

[Evidence](manuals/01-getting-started-and-mfa.md#checked-coach-and-counselor-identity-paths).

### F-062

**Passkey identity refresh uses the word verify for two different actions** · Observed · Solutions and design. Suggested priority Low.

Observed. Staff passkeys offered Sign out and verify again to the tested Coach and Counselor accounts, whose configured policy did not require MFA. Administrator and Coordinator examples show Verify MFA again. Native passkey registration succeeded for both professional accounts using their fresh sessions. This run pictured the sign-out control without pressing it. The tested Psychologist, Psychotherapist, and Psychiatrist accounts with no additional duties also offered the sign-out option and retained their individual training credentials. The verified Lifestyle medicine physician and Institutional counselor accounts showed the sign-out control. The verified Neurologist account used the in-session MFA recheck.

Reader or process impact. The two labels can imply the same authenticator step even though one explicitly ends the current session.

Suggested next action. Consider naming the sign-in-again option for the action it performs, and mention that it ends the current session before a new sign-in. Decide how to explain this to staff without an authenticator prompt.

[Evidence](manuals/01-getting-started-and-mfa.md#checked-coach-and-counselor-identity-paths).

### F-063

**The staff sign-in FAQ overstated when MFA is mandatory** · Resolved · Documentation. Suggested priority Medium.

Observed. The previous FAQ described mandatory MFA after every staff sign-in. The two independently tested, brand-scoped professional accounts reached the schedule without an authenticator prompt.

Reader or process impact. Readers with valid signed-in accounts could mistake the absence of an authenticator prompt for a setup failure.

Suggested next action. The FAQ now asks readers to complete verification when prompted and links to the account-specific examples. Keep this wording aligned with future role requirements.

[Evidence](FAQ.md#why-did-a-staff-authenticator-link-return-me-to-my-schedule).

### F-064

**Case manager sees a Coordinator badge after verification** · Observed · Solutions and design. Suggested priority Medium.

Observed. After initial enrollment and a later sign-in, the verified synthetic account showed Coordinator in Your workspace. The same account retained an active brand-specific case assignment and could open Case episodes.

Reader or process impact. A newly assigned Case manager could read Coordinator as evidence that the expected assignment is missing.

Suggested next action. Decide where the workspace should show the case assignment. If Coordinator remains the role badge, add a clear path for users to confirm the assigned brand and open Case episodes.

[Evidence](manuals/01-getting-started-and-mfa.md#checked-case-manager-identity-paths).

### F-065

**Passkey registration confirmation does not explain Case manager verification** · Open verification gap · Engineering and Solutions. Suggested priority Medium.

Observed. The synthetic account registered a named virtual passkey and saw Passkey added. You can use it on the staff sign-in page. The native flow also required authenticator verification for the tested password sign-in and the passkey-management recheck. The registration run did not try passkey sign-in or Case episodes access from a passkey session.

Reader or process impact. The confirmation may lead staff to expect the new passkey to cover every identity check for case management.

Suggested next action. Verify the complete passkey sign-in and Case episodes entry path for an assigned Case manager. Clarify the confirmation or add a next-step cue if that path still requires an authenticator or another identity check.

[Evidence](manuals/01-getting-started-and-mfa.md#checked-case-manager-identity-paths).

### F-066

**Generated summary can read awkwardly for action titles** · Observed · Engineering and documentation. Suggested priority Low.

Observed. The final slide of the Case manager authenticator setup deck says You have followed set up an authenticator for case manager access. The shared template inserts an action title into a fixed sentence. The Company administrator’s care pathway submission guide repeats the pattern with You have followed submit a validated care pathway for independent review. Deck 1386 repeats the pattern in You have followed check the mfa requirement and lowercases MFA in the generated sentence.

Reader or process impact. The summary is harder to read even when the task instructions are clear.

Suggested next action. During the library-wide review, use a complete outcome sentence or a neutral summary heading and check representative action and review titles across every format.

[Evidence](decks/persona-features/1032-case-manager-set-up-an-authenticator-for-case-manager-access.md#slide-6-continue-from-here) · [Care pathway submission summary](decks/persona-features/1288-company-administrator-submit-a-validated-care-pathway-for-independent-review.md#slide-6-continue-from-here) · [Monitoring summary](decks/persona-features/1386-psychologist-check-the-mfa-requirement-when-signing-a-monitoring-observation.md#slide-6-continue-from-here).

### F-067

**Authenticator requirements differ between professional accounts** · Observed · Solutions and documentation. Suggested priority Medium.

Observed. The verified Medical acupuncturist and Registered nutritionist-dietitian examples enrolled an authenticator and used it during a later password sign-in before reaching My schedule. The checked Coach and Counselor examples reached the same workspace without an authenticator prompt. Staff passkeys also offered different recheck controls for these policies. The separately tested Psychologist, Psychotherapist, and Psychiatrist accounts without additional duties also reached the schedule without an authenticator prompt. The Neurologist account completed authenticator setup and a separate later challenge. The Lifestyle medicine physician and Institutional counselor accounts reached the same schedule without the prompt.

Reader or process impact. People who land in the same workspace can need different sign-in instructions. A single professional onboarding checklist could send some readers down an unnecessary setup path or skip an authenticator step.

Suggested next action. Make the account-specific setup expectation visible in onboarding. Keep the instructions for each verified specialty and staff assignment tied to its actual prompts.

[Evidence](manuals/01-getting-started-and-mfa.md#checked-medical-acupuncturist-and-dietitian-identity-paths).

### F-068

**Supplementary screenshot appeared next to an unrelated step** · Corrected in the Institutional counselor guide · Documentation. Suggested priority Medium.

Observed. In the first rendered Institutional counselor setup-link guide, an IHC Today screenshot appeared beside the instruction to open the generic authenticator link. The link actually returned to My schedule. IHC Today was verified in a separate navigation.

Reader or process impact. The position of the screenshot could suggest that the setup link opens the institutional calendar.

Suggested next action. Keep supplementary verification captures outside the walkthrough steps unless their image describes the action or outcome shown. Check other decks that reuse a small image set.

[Evidence](manuals/01-getting-started-and-mfa.md#checked-neurologist-lifestyle-medicine-and-institutional-counselor-identity-paths).

### F-069

**Long appointment labels hide the visit time in the selector** · Observed · Design and Solutions. Suggested priority Medium.

Observed. At a 900-pixel desktop viewport, the Appointment selector clipped the timestamp when the synthetic client and service labels were long. The selected visit details still showed the complete date and time. The Institutional counselor run also reproduced the clipping with a consultation-review service label.

Reader or process impact. A user looking at the selector alone could mistake one visit for another before attestation.

Suggested next action. Keep the appointment date and time visible in long labels or beside the selector. Verify keyboard and narrow-screen behavior. The guide points users to the full timestamp in the selected visit details.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-consultation-queue-review).

### F-070

**Disabled attestation leaves the chart prerequisite implicit** · Observed · Engineering, Solutions and Design. Suggested priority Medium.

Observed. Three assigned specialty professionals could see an ended, confirmed visit and its specialty chart link. Attest consultation served was disabled. The general qualification text explained who can attest, while the screen gave no visit-specific reason that its specialty chart still needed to be finalized.

Reader or process impact. The professional may recheck their role or appointment time without knowing which prerequisite to resolve.

Suggested next action. Show a reason next to disabled attestation and connect it to the relevant chart. Check unsigned, signed, upcoming and superseded appointment states while preserving the completion guard.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-specialty-consultation-queue-states).

### F-071

**Lifestyle medicine queue omits two assigned synthetic visits** · Observed · Engineering and Solutions. Suggested priority Medium.

Observed. The Lifestyle medicine physician queue showed zero scoped appointments before and after reload. The disposable fixture separately verified two confirmed appointments assigned in the same brand and within the window, one ended and one upcoming. A fresh native replay showed the upcoming visit in My schedule while the queue remained empty. Direct links for both visits showed the access verification message.

Reader or process impact. In this case the physician could not locate either assigned appointment for encounter review. The empty-state copy did not explain the difference between assigned visits and queue scope.

Suggested next action. Confirm whether reviewed Lifestyle medicine appointments belong in this queue. Compare schedule, queue and direct lookup rules for the same brand and role. If the scope is intentional, explain where to review those visits.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-specialty-consultation-queue-states).

### F-072

**Professional task inventory lists a staff benefit action** · Observed · Engineering and Documentation. Suggested priority Medium.

Observed. The source-derived task list showed Save benefit decision under ten professional personas. In the checked sponsored no-show, the assigned Psychotherapist saw no benefit decision control. The authorized staff operator saved the decision in Sponsored benefit review for the same visit. Separate GCP walkthroughs reproduced the staff-only boundary for Psychiatrist, Psychologist, Counselor and Coach.

Reader or process impact. A guide generated from the shared label alone could send a professional to a control that does not appear in their workspace.

Suggested next action. Keep staff-only actions attached to the staff audience when generating the task inventory. Verify the remaining role mappings before counting them as checked.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-sponsored-encounter-actions).

### F-073

**A presenting concern can be saved after a sponsored no-show** · Observed · Solutions decision requested. Suggested priority Medium.

Observed. In the synthetic sponsored visit, Current outcome showed no show and the assigned Psychotherapist could select and save a broad presenting concern category. The saved category remained after reload. Separate GCP walkthroughs reproduced the no-show category save and reload for Psychiatrist, Psychologist, Counselor and Coach.

Reader or process impact. A reader may infer that a saved category describes an attended consultation. The form describes aggregate sponsor reporting and does not explain how a no-show category is used.

Suggested next action. Clarify whether the field records a pre-visit concern, how the no-show state affects aggregate counts, and what should be shown to the professional. Verify the intended treatment of unclassified and changed values.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-sponsored-encounter-actions).

### F-074

**Direct encounter links offer generic sign-in guidance for a scoped visit** · Observed · Engineering and Design. Suggested priority Medium.

Observed. In the fresh Lifestyle medicine replay, the same active professional session showed an upcoming confirmed visit in My schedule. Opening its direct encounter link or the ended visit link displayed the same instruction to sign in again or contact the clinic administrator.

Reader or process impact. The physician has no visible explanation for why a visit appears on the schedule but cannot be reviewed through the encounter link.

Suggested next action. Clarify the allowed recovery action for a signed-in professional. Distinguish an expired session from an unavailable encounter when the UI can do so without exposing records.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-lifestyle-schedule-and-encounter-lookup).

### F-075

**MSE panel summary gives the same setup hint for a practice restriction** · Observed · Solutions and Design. Suggested priority Medium.

Observed. The collapsed MSE panel told Coach and Counselor that capture awaits clinical review or setup. On expansion the panel said the guided form was unavailable for their current practice type. The synthetic brand already had a recorded review for other eligible types.

Reader or process impact. A practitioner can read the summary as a pending setup task and may miss that the current practice type is excluded.

Suggested next action. Present the same role-specific reason in the collapsed and expanded views. Verify distinct copy for unavailable scope, an unreviewed form and a restricted practice type.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-guided-mse-narrative-review).

### F-076

**MSE validation identifies the domain and leaves the missing field implicit** · Observed · Design and Documentation. Suggested priority Low.

Observed. After entering the fictional mood text without its source, Review MSE narrative showed a general information-source and entry message with a link to the mood domain. Selecting Client report let the same entry reach narrative review.

Reader or process impact. The domain link helps users find the error. The correction still requires them to decide whether the missing piece is status, source or text.

Suggested next action. Name the missing field in the validation links when the reason is known. Check separate empty source, missing text and retained-text states.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-guided-mse-narrative-review).

### F-077

**A confirmed Lifestyle medicine visit has no accessible general session note** · Observed · Engineering and Solutions. Suggested priority Medium.

Observed. My schedule listed the confirmed synthetic Lifestyle medicine visit without a Session notes link. Opening the direct appointment notes URL in the same active session showed This page isn’t available. The guided MSE panel could not be reached from this path.

Reader or process impact. The clinician can see the appointment and still have no guidance on the intended route for a session note.

Suggested next action. Confirm the supported documentation route for reviewed Lifestyle medicine visits. If general Session notes is outside the scope, explain the available alternative in the appointment workspace and fix the candidate inventory.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-institutional-and-lifestyle-mse-contexts).

### F-078

**Session notes gives no certificate eligibility hint before service is recorded** · Observed · Engineering and Solutions. Suggested priority Low.

Observed. In the supervised Psychotherapist walkthrough, a confirmed visit without a recorded service outcome opened Session notes with no Consultation certificates panel or reason for its absence. The panel appeared after the encounter outcome was recorded as served. GCP reproduced the same transition for Psychologist and Psychiatrist in the tested configuration without supervisor co-sign.

Reader or process impact. The clinician may look for the drafting form without knowing which encounter status to check.

Suggested next action. Consider showing the eligibility reason and a link to the encounter outcome in Session notes before certificate drafting becomes available.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-appointment-certificate-draft).

### F-079

**Certificate draft capture assumed the signing confirmation was already open** · Resolved in the identified QA capture · Engineering and Documentation. Suggested priority Low.

Observed. The Psychologist and Psychiatrist runs saved and reopened an unsigned revision. The capture runner then waited for the final signing button and labeled the timeout as part of the save step. On the opened draft, the actual control is Review certificate issuance.

Reader or process impact. A screenshot timeout appeared to be a failed save. A reader following the earlier control label would also miss the separate review step.

Suggested next action. Keep save receipt, reopened revision and issuance-review checks distinct in automation. Use the exact control label in the save guide and verify the signing confirmation in a separate workflow.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-certificate-availability-without-supervisor-co-sign).

### F-080

**The report link appears only after an eligible review** · Observed · Solutions and Design. Suggested priority Low.

Observed. In GCP, Psychologist, Psychotherapist, and Psychiatrist saw Reviews and drafts without an Assessment score changes link before the current-care synthetic assignment had a completed review. The link appeared after the eligible review. The same transition was reproduced for Counselor, Coach, and Institutional counselor with their exact training assignments.

Reader or process impact. A reviewer looking for the report may not know which eligibility condition is missing.

Suggested next action. Decide whether the reviews workspace should show a neutral report eligibility hint that preserves client confidentiality.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-assessment-score-change-report).

### F-081

**A privacy-withheld result gives little guidance on what to do next** · Observed · Solutions and Design. Suggested priority Low.

Observed. The assessment score report displayed Withheld for privacy in place of both paired-client counts and mean change. The report explained the score calculation. The withholding message did not explain the rule or link to further guidance.

Reader or process impact. A reviewer may read the privacy status as an empty result or a failed report.

Suggested next action. Consider a brief privacy note explaining that results below the applicable cohort threshold are withheld. Keep exact low counts and individual client data concealed.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-assessment-score-report-in-additional-roles).

### F-082

**The specialty report opens a generic unavailable page** · Observed · Solutions and Design. Suggested priority Low.

Observed. The synthetic Medical acupuncturist, Registered nutritionist-dietitian, Neurologist, and Lifestyle medicine physician could open Reviews and drafts. With no eligible reviewed assessment in the tested scopes, the report link was absent. The direct report page displayed This page isn’t available.

Reader or process impact. A clinician following a saved report link cannot tell which workflow prerequisite is missing.

Suggested next action. Consider a scope-appropriate return link or a neutral explanation of how report eligibility works. Keep other client and role scopes private.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-specialty-assignment-report-availability).

### F-083

**The couples chart link appears before all roster care access is ready** · Observed · Engineering and Solutions. Suggested priority Medium.

Observed. In the synthetic couples visit, Session notes offered Group session chart while the Psychotherapist had current care access for the primary participant only. The link opened This page isn’t available. After authorized staff enabled current care for the second participant, the same link opened the chart and showed the separate served-attestation prerequisite. The same current-care transition was verified in the Psychologist, Psychiatrist, Counselor and Coach training cases. The Institutional counselor case showed the same transition after the coordinator saved both participants on the no-charge roster.

Reader or process impact. The generic page gives the assigned clinician no indication which care or encounter prerequisite should be checked.

Suggested next action. Consider explaining that the group chart requires current care for the full roster. Provide an appropriate staff follow-up route without disclosing another participant’s details.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-couples-session-chart-and-addenda).

### F-084

**Group signing gives a generic refusal when signing MFA is missing** · Observed · Engineering and Solutions. Suggested priority Medium.

Observed. The synthetic Psychologist, Psychiatrist, Counselor and Coach could open a served couples chart after both participants were in current care. Their sessions had no MFA enrollment or recent verification. Signing displayed a generic checklist and saved no revision. The generic MFA setup address returned each active session to My schedule. An Institutional counselor account also lacked enrolled and recent verification and received the same generic signing refusal after a served couples visit.

Reader or process impact. The clinician has no indication that signing requires MFA or how to reach the supported verification flow.

Suggested next action. Show the signing MFA requirement before submission and provide the supported enrollment or verification path for that session. Keep role and care checks in place.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-couples-chart-signing-refusal).

### F-085

**The requester gets a generic Saved message after requesting note access** · Observed · Design and Solutions. Suggested priority Low.

Observed. The two synthetic note-access requests returned Saved. The requester’s note body stayed hidden while each request was pending.

Reader or process impact. The requester may be unsure whether a request was submitted or note access was granted.

Suggested next action. Show that the request was submitted and is pending the author or authorized approver’s decision.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-note-access-request-decisions).

### F-086

**A disallowed note access expiry produces a generic note-details message** · Observed · Engineering and Design. Suggested priority Medium.

Observed. The expiry field accepted a time about 30 minutes in the future and enabled approval. The server kept the request pending. The form displayed Check the note details and try again. Correcting the expiry to about two hours allowed approval.

Reader or process impact. The reviewer may reread the note or request instead of correcting the time field.

Suggested next action. Validate the selected expiry against the range already shown. Identify the expiry field in the feedback when the time falls outside that range.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-note-access-request-decisions).

### F-087

**The requester sees the same hidden-note copy across different request states** · Observed · Solutions and Design. Suggested priority Low.

Observed. The requesting Psychologist saw Note body hidden. Request access from the note author. before requesting access, after the separate denial, and after the approved grant expired.

Reader or process impact. The requester cannot tell from the note entry whether the last request was declined or a prior grant expired.

Suggested next action. Consider showing the requester the status of their own request or grant while preserving the private note body and clinician details.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-note-access-request-decisions).

### F-088

**Risk alerts gives the same access checklist for the tested unavailable scopes** · Observed · Solutions and Design. Suggested priority Medium.

Observed. All ten exact synthetic accounts could open Assessment risk alerts from the menu. Their alert lists stayed unavailable after reload. The page showed the same checklist for designation, qualification, brand authority and verified MFA, with Verify MFA as a visible action.

Reader or process impact. The clinician can see the general requirements and still be unsure which condition to review or whom to contact.

Suggested next action. Provide a scope-appropriate eligibility or support hint for the signed-in account. Preserve the existing confidentiality of alerts and other roles.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-professional-worklist-states).

### F-089

**Two professional menu entries use different wording from the opened pages** · Observed · Design and Documentation. Suggested priority Low.

Observed. Assigned clients opened Client clinical history. Clinical follow-up opened Disclosure and follow-up worklist. The same text differences were visible across all ten tested roles.

Reader or process impact. Users searching by the page title may overlook the corresponding menu entry.

Suggested next action. Use consistent menu and page labels where practical or show both labels together in navigation help.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-professional-worklist-states).

### F-090

**Four administration links use wording different from their page headings** · Observed · Design and Documentation. Suggested priority Low.

Observed. Completion correction approvers opened Clinical completion correction approvers. HMO contracts and access opened HMO contracts and coordinator access. HMO service mapping opened Contract service mapping. Risk response configuration opened Assessment response policy and team.

Reader or process impact. Administrators may not recognize a menu link when a handoff uses the destination page title.

Suggested next action. Review the four link names together and align the terms people search for. Include both names in staff help while labels differ.

[Evidence](manuals/11-configurations-and-reference.md#checked-company-administrator-review-paths).

### F-091

**The configuration manual described the consultation follow-up report as record retention** · Documentation corrected · Documentation. Suggested priority Medium.

Observed. The configuration manual previously described the route as record retention and archival windows. The native screen and report show whether a second individual consultation was recorded within 30 elapsed days and withhold both counts for small groups.

Reader or process impact. Staff looking for records retention can open a follow-up analytics report and mistake the workflow for an archival control.

Suggested next action. Review related orientation material for the same wording. Use the report’s 30-day return definition and locate records retention separately in approved governance material.

[Evidence](manuals/11-configurations-and-reference.md#checked-company-administrator-review-paths).

### F-092

**Booking channel review loses its selected brand on a full reload** · Observed · Solutions and Design. Suggested priority Low.

Observed. The tested administrator selected a company and brand and saw the empty service result. A full browser reload returned to Select company and brand. Choosing the same scope again reopened the same empty result. A second run captured the blank selector immediately after reload and the empty service result after reselecting the brand.

Reader or process impact. After a refresh, the administrator needs to repeat the scope selection before deciding whether the brand has available services.

Suggested next action. Consider retaining the validated company and brand in the URL or restoring the last permitted read scope. Keep scope visible and revalidate access before loading it.

[Evidence](manuals/11-configurations-and-reference.md#checked-company-administrator-configuration-front-doors).

### F-093

**Three administrator configuration paths need explicit preparation wording** · Documentation corrected · Documentation. Suggested priority Low.

Observed. The guide plan used review wording for formulary entries, headache score capture and nutrition medication rules. The native Company administrator headings say Prepare. Their scope text identifies a separate credentialed review.

Reader or process impact. Training that simply says review can blur who prepares evidence and who signs off an item.

Suggested next action. Keep preparation and credentialed clinical review distinct in the guide index and release training. Check cross-role handovers for the same wording.

[Evidence](manuals/11-configurations-and-reference.md#checked-company-administrator-configuration-front-doors).

### F-094

**The statutory register starts with Review invoices inactive until a branch is selected** · Observed · Design and Documentation. Suggested priority Low.

Observed. The native register showed Choose a branch and an inactive Review invoices button in the tested entry state. The page says the register is scoped by branch and date range. A completed follow-up selected the synthetic branch and ran the enabled review control. The scoped result contained no invoices.

Reader or process impact. A first-time administrator may miss the requirement if they scroll directly to the disabled control.

Suggested next action. Include Choose a branch beside the inactive action or add an inline message that explains the branch requirement.

[Evidence](manuals/11-configurations-and-reference.md#checked-company-administrator-configuration-front-doors).

### F-095

**The isolated QA sender service is unavailable** · QA limitation · Engineering and Solutions. Suggested priority Medium.

Observed. The Company administrator opened Notification sender and saw Sender setup is unavailable. Ask the technical operator to check the private service configuration. Refresh status returned HTTP 503 with the same message.

Reader or process impact. The unavailable state is documented. The capture session could not demonstrate a configured mailbox, connection or reconnection.

Suggested next action. Provide a dedicated QA sender configuration and an authorized synthetic mailbox. Exercise the connection, reauthorization and disconnect states in that environment.

[Evidence](manuals/11-configurations-and-reference.md#checked-company-administrator-configuration-front-doors).

### F-096

**The statutory register clips the selected branch label** · Observed · Design and Documentation. Suggested priority Medium.

Observed. The selected statutory register Branch control held the full synthetic company and MindWell.PH label. The collapsed field at the tested 1150-pixel desktop width clipped the text before the branch name.

Reader or process impact. An administrator checking the scope of a report can see the company prefix while the branch name is hidden.

Suggested next action. Show the full selected branch near the filters, or give the collapsed field room to display the branch. Include similarly named branches and narrow views in the check.

[Evidence](manuals/11-configurations-and-reference.md#checked-company-administrator-settings-actions).

### F-097

**Attendance policies and the SLA timer studio apply different no-show ranges** · Observed · Engineering and Solutions. Suggested priority Medium.

Observed. Attendance policies accepts 0–120 minutes and saved 65 as synthetic version 1. The SLA timer studio showed the same 65-minute value but its editor accepts 5–60. The browser blocked submission before a request. The screenshot shows the 65-minute entry. The native validation popup remains unpictured. An allowed 30-minute value then saved as version 2 and survived reload.

Reader or process impact. A valid existing brand value appears in the timer editor as an invalid draft. A user opening the compact editor cannot save that existing value from this screen.

Suggested next action. Confirm the intended range for each workflow. Align the controls if both should edit the same policy, or explain the narrower scope beside the field and direct users to Attendance policies when needed.

[Evidence](manuals/11-configurations-and-reference.md#checked-company-administrator-settings-actions).

### F-098

**Nine dated reports reject their prefilled month values** · Observed · Engineering and Solutions. Suggested priority Medium.

Observed. R01, R02, R06, R07, R10, R13, R25, R27 and R30 displayed prefilled YYYY-MM values in fields labeled YYYY-MM-01. The default Load report requests returned HTTP 400 with generic query errors. Entering the first day of the same month in both fields allowed each report to load.

Reader or process impact. The starting values look ready, but the first report load fails. The error gives no date-format hint.

Suggested next action. Prefill the date form with the format accepted by the report. Put a field-level message beside an invalid month and add coverage for the first load with untouched defaults.

[Evidence](manuals/06-reporting-and-analytics-guide.md#checked-company-administrator-report-workflows).

### F-099

**The R01 Brand selector loads a company-wide scope** · Observed · Design and Documentation. Suggested priority Medium.

Observed. R01 displayed a Brand selector. Choosing MindWell.PH and loading the report returned the company scope and all authorized brands. The resulting scope line showed a numeric company label.

Reader or process impact. A reader can select one brand and assume the figures are filtered to that brand.

Suggested next action. Label the selector for the report scope it controls and display the company name with an explicit all-authorized-brands caption.

[Evidence](manuals/06-reporting-and-analytics-guide.md#checked-company-administrator-report-workflows).

### F-100

**The reporting manual called the R30 preview an NPS summary** · Documentation corrected · Documentation. Suggested priority Medium.

Observed. The manual’s report directory described R30 as a Net Promoter Score summary. The native preview defines its input as 1–5 session ratings and says it does not collect a recommendation question.

Reader or process impact. A reader can interpret the preview proxy as a standardized recommendation measure.

Suggested next action. Use the rating-preview name in manuals, release notes and handoff material. Keep the outcome definition alongside any exported label.

[Evidence](manuals/06-reporting-and-analytics-guide.md#checked-company-administrator-report-workflows).

### F-101

**Some report table headers run together visually** · Observed · Design. Suggested priority Low.

Observed. The desktop GCP results for R02, R07 and R25 displayed adjacent table headings with no visible separation in the tested empty-table state.

Reader or process impact. A reader may interpret adjoining labels as one field or miss which headings go together.

Suggested next action. Add cell spacing or quiet rules for report headings and check the empty and populated tables at the supported widths.

[Evidence](manuals/06-reporting-and-analytics-guide.md#checked-company-administrator-report-workflows).

### F-102

**An unsaved Report Studio edit disables Preview report** · Observed · Solutions and Design. Suggested priority Low.

Observed. After changing a saved recipe from Table to Bar chart, Preview report remained visible and inactive. Saving the new revision restored the control.

Reader or process impact. A user can see the control and may need guidance to understand which step makes it available again.

Suggested next action. Add a brief Save recipe prompt next to the disabled preview when a recipe has unsaved changes.

[Evidence](manuals/06-reporting-and-analytics-guide.md#checked-operations-reports-and-report-studio).

### F-103

**A Report Studio bar preview can contain withheld cells and no bars** · Observed · Design and Documentation. Suggested priority Low.

Observed. The synthetic recipe was saved and reopened with Bar chart selected. Its preview displayed the appointment table with every small-cohort value withheld, and no bars were available for those withheld cells.

Reader or process impact. A user may think the visualization choice failed to save when privacy rules suppress all values.

Suggested next action. Show the saved visualization and explain when bars are hidden by privacy rules in the preview.

[Evidence](manuals/06-reporting-and-analytics-guide.md#checked-operations-reports-and-report-studio).

### F-104

**The R15 matrix uses a technical privacy term for withheld counts** · Observed · Design and Documentation. Suggested priority Low.

Observed. The R15 matrix labeled a withheld monthly row Suppressed (< k-anonymity floor). The adjacent R14 workflow used Withheld for privacy.

Reader or process impact. A reader may need help understanding the technical term before interpreting the unavailable row.

Suggested next action. Use consistent plain-language privacy copy and explain the cohort threshold where users see the result.

[Evidence](manuals/06-reporting-and-analytics-guide.md#checked-institutional-workplan-reports).

### F-105

**The R19 menu and page describe the feedback measure differently** · Observed · Solutions and Documentation. Suggested priority Low.

Observed. Institutional workplan calls R19 outreach & survey. The report page calls the result a single-rating preview and displays Rating, Status and Count.

Reader or process impact. A reader looking for the survey may expect a complete set of survey questions and measures.

Suggested next action. Align the menu and page terminology and describe the exact feedback measure alongside the report link.

[Evidence](manuals/06-reporting-and-analytics-guide.md#checked-institutional-workplan-reports).

### F-106

**R21 replaces both result tables with a single small-cohort privacy notice** · Documentation corrected · Documentation. Suggested priority Low.

Observed. After a successful R21 query for an eligible synthetic brand, the page said categories and counts were unavailable to protect small cohorts. Both result tables were absent after each run.

Reader or process impact. A reader comparing the result with a guide for a reportable cohort may look for tables that the privacy rule hides.

Suggested next action. Keep the small-cohort notice and the checked reportable-cohort examples together in the reporting manual.

[Evidence](manuals/06-reporting-and-analytics-guide.md#checked-institutional-workplan-reports).

### F-107

**Report Studio had four distinct download paths missing from the task library** · Documentation corrected · Documentation. Suggested priority Low.

Observed. A saved report preview offered CSV, Excel, PDF and PowerPoint downloads. Each completed on GCP, preserved the synthetic report rows and kept all withheld counts blank.

Reader or process impact. Readers could follow the original preview walkthrough without knowing which file types were available or how to verify the downloaded result.

Suggested next action. Keep one walkthrough per download format and include the expected file name and privacy behavior.

[Evidence](manuals/06-reporting-and-analytics-guide.md#checked-report-studio-downloads).

### F-108

**The completed year label and its editable value visually run together** · Observed · Design. Suggested priority Low.

Observed. On the R15 and R21 institutional report forms at 1,160 pixels, Completed Manila year and the selected value appear together without a visible gap.

Reader or process impact. The year can read as part of the label instead of a separate editable control.

Suggested next action. Separate the label from the year input with spacing and a visible input boundary.

[Evidence](manuals/06-reporting-and-analytics-guide.md#checked-institutional-workplan-reports).

### F-109

**The HMO confirmations link opens a generic unavailable page without an active contract** · Observed · Engineering and Solutions. Suggested priority Medium.

Observed. The synthetic Company administrator saw Originally LOA-backed confirmations in HMO consultation follow-up. With zero active contracts in scope, the link opened This page isn’t available. The same account could open the report after adding a synthetic active contract.

Reader or process impact. The link looks actionable, while the destination gives no contract prerequisite or next step.

Suggested next action. Show the contract prerequisite next to the link or provide an explicit unavailable-contract state in the report workspace.

[Evidence](manuals/06-reporting-and-analytics-guide.md#checked-hmo-loa-confirmation-report-paths).

### F-110

**The HMO report validates the date range and contract with one message** · Observed · Solutions and Design. Suggested priority Low.

Observed. A three-month range triggered Choose an HMO contract and up to two closed Manila months even though an active contract was selected. The report query was sent only after shortening the range to two months.

Reader or process impact. A reader may reselect a valid contract while trying to identify which field needs correcting.

Suggested next action. Identify the date range that exceeds two months and place its correction next to the month inputs.

[Evidence](manuals/06-reporting-and-analytics-guide.md#checked-hmo-loa-confirmation-report-paths).

### F-111

**The clinical manual overstated what the disclosure and follow-up workspace includes** · Documentation corrected · Clinical Solutions and Documentation. Suggested priority Medium.

Observed. The manual described an embedded safety-plan form. The tested workspace explicitly described tracking only and said that the licensed form is not included. Saving the concern displayed Clinical tracking saved. No message was sent.

Reader or process impact. Staff following the old manual could look for a licensed form in the workspace or assume a saved concern has been communicated.

Suggested next action. Keep the tracking steps and clinic-led form and communication procedures clearly described where staff open this workflow.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-assigned-client-disclosure-and-follow-up).

### F-112

**One-line workflow screenshots become small in editable decks** · Observed · Documentation and Design. Suggested priority Low.

Observed. The HMO date validation image occupies 0.134 inches vertically in its PowerPoint slide. The psychologist’s awaiting-review result occupies 0.182 inches. Both original captures are available at full size. The independent-review message occupies 0.175 inches in the care pathway submission result and in the approval boundary walkthrough and result. The empty Assigned clients notice occupies 0.166 inches on slide 3 of each specialty follow-up guide.

Reader or process impact. Readers may need to zoom to check the exact validation or status wording.

Suggested next action. Capture tighter views of one-line messages and include the exact interface wording as selectable slide text.

[HMO validation slide](decks/persona-features/1271-company-administrator-correct-an-hmo-report-period-longer-than-two-months.md#slide-3-2-read-the-validation-message) · [Psychologist result slide](decks/persona-features/1274-psychologist-record-a-professional-concern-for-an-assigned-client.md#slide-5-check-the-result) · [Care pathway submission result](decks/persona-features/1288-company-administrator-submit-a-validated-care-pathway-for-independent-review.md#slide-5-check-the-result) · [Care pathway approval boundary](decks/persona-features/1289-company-administrator-check-the-care-pathway-author-approval-boundary.md#slide-3-2-read-the-approval-message) · [Specialty directory slide](decks/persona-features/1291-acupuncturist-check-disclosure-and-follow-up-access-for-a-scheduled-client.md#slide-3-2-review-client-clinical-history).

### F-113

**Care pathway rule transitions share the Confirm change label** · Observed · Solutions and Design. Suggested priority Low.

Observed. Validate draft, Submit for review, Approve rule, Publish approved rule and Retire rule all used Confirm change in the tested synthetic workflow.

Reader or process impact. The confirmation button gives little help distinguishing the rule transition that will be recorded.

Suggested next action. Use the name of the selected transition on its confirmation button.

[Confirm approval](assets/screenshots/short-guides/company-admin-care-pathways-independent-approve-confirm-2026-12-02.png) · [Evidence](manuals/11-configurations-and-reference.md#checked-care-pathway-approval-publication-and-retirement).

### F-114

**The sample matcher shows default requirements in several rule states** · Observed · Solutions and Documentation. Suggested priority Low.

Observed. The checked sample showed Default booking requirements while the rule awaited independent approval, after approval while it awaited publication, and after retirement. It showed Synthetic minor pathway only while the rule was published.

Reader or process impact. The same default heading can appear in different rule states, giving an administrator little help identifying why the sample did not match.

Suggested next action. Show which rule state applies when a sample falls back to the default requirements.

[Default result](assets/screenshots/short-guides/company-admin-care-pathways-independent-approve-sample-result-2026-12-02.png) · [Published rule match](assets/screenshots/short-guides/company-admin-care-pathways-independent-publish-sample-result-2026-12-02.png) · [Evidence](manuals/11-configurations-and-reference.md#checked-care-pathway-approval-publication-and-retirement).

### F-115

**The selected Care pathways brand name is clipped at 1,160 pixels** · Observed · Design and Solutions. Suggested priority Medium.

Observed. The selected option was CML Psychological and Well-being Services · MindWell.PH. At the tested width the control displayed only part of the company name and clipped the brand name.

Reader or process impact. An administrator can have trouble confirming which brand will receive the rule change.

Suggested next action. Keep the selected brand name visible and move the longer company name into supporting text.

[Evidence](manuals/11-configurations-and-reference.md#checked-care-pathway-draft-and-review).

### F-116

**A confirmed specialty booking can leave disclosure and follow-up unavailable** · Observed · Clinical Solutions and Design. Suggested priority Medium.

Observed. The Medical acupuncturist, Registered nutritionist-dietitian, Neurologist and Lifestyle medicine physician each had a verified confirmed booking. The checked assigned-client directory showed no care relationship in all four role sessions. The known synthetic follow-up link opened This page isn’t available in the same signed-in session.

Reader or process impact. A professional who sees an assigned appointment may need guidance on where to record follow-up within their role.

Suggested next action. Explain which care relationship enables the general workflow and identify the intended route for specialty follow-up.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-specialty-disclosure-and-follow-up-availability).

### F-117

**Clinical review acceptance controls and discussion availability** · Observed · Clinical Solutions and Design. Suggested priority Medium.

Observed. In six tested accounts, Safety planning discussion was absent after reviewer designation and appeared after the reviewer accepted the episode. The Tracking action menu said Accept own clinical review responsibility and the button said Save accept own clinical review responsibility.

Reader or process impact. A new reviewer may need to locate the acceptance action before discovering where participation can be recorded.

Suggested next action. Link the designation notice to the acceptance action and use a direct confirmation label such as Accept clinical review responsibility.

[Reviewer designation notice](assets/screenshots/short-guides/professional-client-follow-up-participation-shared-designation-2026-12-02.png) · [Acceptance button](assets/screenshots/short-guides/professional-client-follow-up-participation-shared-accept-control-2026-12-02.png) · [Discussion control after acceptance](assets/screenshots/short-guides/professional-client-follow-up-participation-shared-discussion-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-clinical-review-acceptance-and-participation).

### F-118

**Participation outcomes and missing-context recovery have separate examples** · Verified for six roles · Clinical Solutions and Documentation. Suggested priority Medium.

Observed. The six completed-discussion guides established the first outcome. The later walkthroughs verified partial, declined and client-unavailable records and the required context check for each role.

Reader or process impact. Each guide now identifies the outcome and its prerequisite. The recovery guide shows how to correct the empty context field.

Suggested next action. Use the documented outcome and recovery guides during handoff and use the linked form finding to improve the prerequisite cue.

[Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-participation-variants-and-required-context).

### F-119

**Participation context becomes required without a visible required marker** · Observed · Clinical Solutions and Design. Suggested priority Medium.

Observed. In all six checked roles, selecting partial participation, declined or client unavailable made Barriers or context required. The visible field label stayed the same. With the field empty, the browser blocked submission before it sent a save request. The checked browser focused the field and displayed Please fill out this field.

Reader or process impact. A reviewer can discover that context is required only after trying to save.

Suggested next action. Mark the field required when the selected outcome needs context and show an inline message when it is empty.

[Browser validation beside the required context field](assets/screenshots/short-guides/professional-client-follow-up-participation-validation-psychologist-validation-panel-2026-12-02.png) · [Corrected partial participation form](assets/screenshots/short-guides/professional-client-follow-up-participation-alternatives-shared-partial-context-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-participation-variants-and-required-context).

### F-120

**One capture showed a participation row in place of the save confirmation** · Excluded from the checked decks · Documentation. Suggested priority Low.

Observed. The psychologist’s partial-outcome image contained Partially participated even though the capture receipt identified the confirmation message. The independently checked history and other correctly pictured confirmation captures were available. A later Psychiatrist MSE capture clipped the preview label below the title. The walkthrough uses a reviewed shared frame for the same title and preview state independently observed in all six roles.

Reader or process impact. A capture receipt alone would have let an incorrectly labeled image appear in the guide.

Suggested next action. Keep visual comparison in the capture review and check the confirmation after the form finishes updating.

[Reviewed confirmation](assets/screenshots/short-guides/professional-client-follow-up-participation-alternatives-shared-record-saved-2026-12-02.png) · [Retained partial outcome](assets/screenshots/short-guides/professional-client-follow-up-participation-alternatives-shared-partial-history-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-participation-variants-and-required-context) · [MSE capture follow-up](#f-135).

### F-121

**Care pathways has different review steps for rules and intake versions** · Observed · Solutions and Design. Suggested priority Medium.

Observed. A Company administrator authored and published the checked Short HMO intake after typing PUBLISH. In the checked rule workflow, the author could submit a rule and the page required another administrator to approve it.

Reader or process impact. An administrator working on both configurations may be unsure when an independent reviewer is needed.

Suggested next action. Show the applicable review requirement when each item is opened and confirm the intended approval policy for intake versions.

[Short HMO published version](assets/screenshots/short-guides/company-admin-care-pathways-intake-verified-intake-publish-published-version-2026-12-02.png) · [Pathway rule review message](assets/screenshots/short-guides/company-admin-care-pathways-rules-rule-independent-review-2026-12-02.png) · [Evidence](manuals/11-configurations-and-reference.md#checked-short-hmo-intake-draft-and-publication).

### F-122

**Missing intake publication confirmation also calls out the title and reason** · Observed · Solutions and Design. Suggested priority Low.

Observed. The synthetic Short HMO intake already had a valid title and reason. With confirmation empty, Publish intake version showed Check the title and reason. Type PUBLISH to publish the version. The corrected request published.

Reader or process impact. The combined message can send an administrator back to fields that were already valid.

Suggested next action. Place a specific confirmation message beside Type PUBLISH to publish. Keep title, reason and question feedback beside their own controls.

[Confirmation reminder](assets/screenshots/short-guides/company-admin-care-pathways-intake-verified-intake-publish-missing-message-2026-12-02.png) · [Corrected confirmation](assets/screenshots/short-guides/company-admin-care-pathways-intake-verified-intake-publish-typed-confirmation-2026-12-02.png) · [Evidence](manuals/11-configurations-and-reference.md#checked-short-hmo-intake-draft-and-publication).

### F-123

**Full intake can publish with a single name question** · Observed · Clinical Solutions and Design. Suggested priority Medium.

Observed. The synthetic Full intake initially showed Select at least one intake question before publishing. Selecting only Name you would like us to use allowed the same version to publish and it remained visible after reopening.

Reader or process impact. The Full intake label may suggest particular required sections even when the published form contains a single question.

Suggested next action. Confirm whether the named Full intake type should require a minimum set of questions or show the selected question count at publication.

[No-question message](assets/screenshots/short-guides/company-admin-care-pathways-intake-variants-full-empty-questions-2026-12-02.png) · [Selected name question](assets/screenshots/short-guides/company-admin-care-pathways-intake-variants-full-corrected-question-2026-12-02.png) · [Retained Full intake version](assets/screenshots/short-guides/company-admin-care-pathways-intake-variants-full-retained-published-2026-12-02.png) · [Evidence](manuals/11-configurations-and-reference.md#checked-other-intake-types-and-question-recovery).

### F-124

**R21 labels make partial milestone suppression hard to read** · Observed · Design and Solutions. Suggested priority Medium.

Observed. The checked R21 report displayed a reportable reintegration row. Its hardship milestone table showed raw identifiers such as pre_travel_briefing and adjacent values suppressed and Suppressed in the status and count columns.

Reader or process impact. Readers may have trouble identifying the milestone or seeing why one table contains a count while the other table masks its counts.

Suggested next action. Use readable milestone labels, separate the status and count columns visually, and add a short privacy explanation next to the suppressed table.

[Reportable reintegration row](assets/screenshots/short-guides/company-admin-r21-reportable-in-house-r21-reloaded-2026-12-02.png) · [Suppressed milestone table](assets/screenshots/short-guides/company-admin-r21-reportable-in-house-r21-milestone-result-2026-12-02.png) · [Evidence](manuals/06-reporting-and-analytics-guide.md#checked-r21-reportable-and-suppressed-results).

### F-125

**Clinical history offers both an on-page follow-up link and a separate follow-up page** · Documented route variation · Clinical Solutions and Documentation. Suggested priority Low.

Observed. Clinical history displayed Disclosure and follow-up in its section navigation and Open disclosure and follow-up without loading the full history above it. Six roles used the section link in Clinical history to save a concern and view a retained participation record.

Reader or process impact. People who learn one entry route may need help recognizing the other route and locating the same tracking controls.

Suggested next action. Show both entry routes in training, using the visible link wording and the destination in each guide.

[On-page section link](assets/screenshots/short-guides/professional-history-follow-up-participation-shared-history-navigation-2026-12-02.png) · [Standalone page link](assets/screenshots/short-guides/professional-history-follow-up-participation-shared-direct-link-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-disclosure-and-participation-from-clinical-history).

### F-126

**The sponsored service selector leaves out the terms needed to check a paid equivalent** · Observed · Solutions and Design. Suggested priority Medium.

Observed. When the test had no eligible paid equivalent, the editor asked for a paid service with the same duration and currency. The selected service control displayed its name without the duration or currency.

Reader or process impact. An administrator needs to look up the selected service terms before comparing paid equivalents.

Suggested next action. Show the selected duration and currency beside the eligibility message and link to the service configuration.

[Selected service](assets/screenshots/short-guides/company-admin-care-pathways-sponsor-fields-unmatched-sponsored-2026-12-02.png) · [Eligibility message](assets/screenshots/short-guides/company-admin-care-pathways-sponsor-fields-unmatched-eligibility-2026-12-02.png) · [Evidence](manuals/11-configurations-and-reference.md#checked-sponsor-program-and-paid-equivalent).

### F-127

**A long sponsored service name is clipped in its selected field** · Observed · Design. Suggested priority Low.

Observed. At the tested 1,160-pixel viewport, the Sponsored service selector clipped the final part of the fictional name.

Reader or process impact. Similar service names may be difficult to distinguish after selection.

Suggested next action. Let the selected name wrap or show the complete name beside the control.

[Selected service](assets/screenshots/short-guides/company-admin-care-pathways-sponsor-fields-unmatched-sponsored-2026-12-02.png) · [Eligibility message](assets/screenshots/short-guides/company-admin-care-pathways-sponsor-fields-unmatched-eligibility-2026-12-02.png) · [Evidence](manuals/11-configurations-and-reference.md#checked-sponsor-program-and-paid-equivalent).

### F-128

**Empty Session notes gives no direct link to start a draft** · Observed · Clinical Solutions and Design. Suggested priority Medium.

Observed. For six professional roles, Session notes in an empty Clinical history displayed that no notes were recorded and offered no draft creation control. The professional started the draft through Session notes on the scheduled visit, then returned to Clinical history to see it.

Reader or process impact. A professional who starts from Clinical history may need to leave the page and find the intended visit to create the first draft.

Suggested next action. Confirm that new drafts must be attached to a visit. Consider adding a short explanation and a scoped link to My schedule from the empty state.

[Empty session notes](assets/screenshots/short-guides/professional-history-session-note-drafts-visible-psychologist-empty-2026-12-02.png) · [Appointment entry](assets/screenshots/short-guides/professional-history-session-note-drafts-visible-psychologist-schedule-note-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-starting-and-revising-session-note-drafts).

### F-129

**Draft save controls use different wording in the appointment and Clinical history** · Documented route variation · Clinical Solutions and Documentation. Suggested priority Low.

Observed. The appointment workspace showed Save current draft for the new note. Clinical history showed Save changes inside Continue draft after the note existed. After reload, the latter action appeared as Version 2: Revised draft and kept the note in draft status for six roles.

Reader or process impact. A person following appointment instructions may look for the same label in Clinical history or miss the Save changes control inside Continue draft.

Suggested next action. Use the visible control label for each location in training. Review whether the controls and outcome text can make the draft status more prominent.

[Appointment save](assets/screenshots/short-guides/professional-history-session-note-drafts-visible-psychologist-create-draft-2026-12-02.png) · [Clinical history save](assets/screenshots/short-guides/professional-history-session-note-drafts-visible-psychologist-save-history-2026-12-02.png) · [Revised draft](assets/screenshots/short-guides/professional-history-session-note-drafts-visible-psychologist-retained-edit-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-starting-and-revising-session-note-drafts).

### F-130

**The first appointment draft capture missed the sticky save button** · Corrected capture · Documentation. Suggested priority Medium.

Observed. Initial captures targeted the appointment’s Save current draft button. The audit confirmed that label, but the resulting images showed adjacent save-status text or a partly cut-off button. The replacement captures show the button in its save-status region.

Reader or process impact. The first images could not illustrate the action reliably.

Suggested next action. Review the screenshot pixels for each sticky control and capture the visible status region when the button alone produces a shifted crop.

[Corrected appointment save image](assets/screenshots/short-guides/professional-history-session-note-drafts-visible-psychologist-create-draft-2026-12-02.png) · [Related capture finding](#f-120) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-starting-and-revising-session-note-drafts).

### F-131

**Self-pay discount stays editable under two fallback settings that discard its value** · Observed · Solutions and Design. Suggested priority Medium.

Observed. The field said that the discount applies to the self-pay fallback. It still accepted 15 under Hold for coordinator review and Stop and request sponsor renewal. Reopening both programs showed zero. The Calendar year and Rolling 12 months examples kept 15 with Review discounted self-pay.

Reader or process impact. An administrator can enter a value that will be ignored and may expect it to remain saved.

Suggested next action. Consider disabling or hiding the amount when the selected fallback cannot use it. Explain when switching the fallback clears the amount.

[Discount before save](assets/screenshots/short-guides/company-admin-care-pathways-sponsor-variants-reopened-hold-typed-discount-2026-12-02.png) · [Discount after reopen](assets/screenshots/short-guides/company-admin-care-pathways-sponsor-variants-reopened-hold-retained-discount-2026-12-02.png) · [Evidence](manuals/11-configurations-and-reference.md#checked-sponsor-periods-and-exhausted-balance-settings).

### F-132

**Sponsor terms labels sit in different grid cells from their selectors** · Observed · Design and Engineering. Suggested priority Medium.

Observed. At the 1,160-pixel test width, Benefit period appeared in the right column of one row and its selector at the left of the next. When the balance reaches zero appeared in the middle column and its selector appeared at the right. Native label associations still identified both controls.

Reader or process impact. An administrator reading across the form can pair a label with the wrong setting.

Suggested next action. Keep each label and selector in the same layout cell. Recheck the form at desktop and narrow widths and retain the native label associations.

[Reopened program terms](assets/screenshots/short-guides/company-admin-care-pathways-sponsor-variants-reopened-hold-retained-terms-2026-12-02.png) · [Evidence](manuals/11-configurations-and-reference.md#checked-sponsor-periods-and-exhausted-balance-settings).

### F-133

**Appointment signing offers no MFA recovery link when a professional can open the form** · Observed · Clinical Solutions and Engineering. Suggested priority Medium.

Observed. In synthetic QA, six ordinary professional accounts without enrolled MFA could fill out a monitoring observation and a lifestyle plan. The signed submits were declined. Both messages mentioned recent MFA and included no direct action link. Reload showed no saved observation or shared plan in the checked cases. The checked Psychologist and Psychotherapist accounts with recent verified MFA successfully signed both forms.

Reader or process impact. A professional can complete the form and reach submission before learning that a recent MFA check is required. The message provides no direct way to continue.

Suggested next action. Show the signing prerequisite before the professional fills the form. Confirm the supported MFA setup or verification route for each eligible professional and offer that action where appropriate.

[Observation signing message](assets/screenshots/short-guides/professional-appointment-monitoring-recent-mfa-psychologist-observations-mfa-message-2026-12-02.png) · [Lifestyle plan signing message](assets/screenshots/short-guides/professional-appointment-monitoring-recent-mfa-psychologist-plans-mfa-message-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-appointment-signing-without-recent-mfa) · [Signed outcomes](manuals/03-clinical-workflows-and-prescribing.md#checked-signed-monitoring-and-lifestyle-plans).

### F-134

**Some capture captions repeat the word Synthetic** · Observed · Documentation and Engineering. Suggested priority Low.

Observed. The captions in deck 1370 read Synthetic synthetic professional workspace. The template adds Synthetic before a caption description that already starts with the same word.

Reader or process impact. The repeated label distracts from the capture context and makes some captions harder to scan.

Suggested next action. Keep the synthetic label once in the shared caption template and check existing exported captions during the library review.

[Evidence](decks/persona-features/1370-psychologist-start-a-new-session-note-draft-from-the-appointment.md#slide-1-start-a-new-session-note-draft-from-the-appointment).

### F-135

**Two Session notes links lead to different views of MSE** · Observed · Clinical Solutions and Design. Suggested priority Medium.

Observed. For 6 checked professional roles, the Session notes link in Clinical history moved to the client notes section. The Session notes link on the assigned visit opened the appointment workspace, which displayed Mental Status Examination (MSE). The checked empty client notes section offered no MSE control.

Reader or process impact. Professionals starting from the client history may need to return to My schedule to locate the correct encounter and its MSE tools.

Suggested next action. Name the two destinations clearly in documentation. Consider an authorized appointment shortcut or explanation in Clinical history for professionals who look for MSE there.

[Client history link](assets/screenshots/short-guides/professional-history-documents-and-mse-entry-shared-mse-history-entry-2026-12-02.png) · [Appointment entry](assets/screenshots/short-guides/professional-history-documents-and-mse-entry-shared-mse-appointment-tool-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-unsigned-document-drafts-and-mse-entry).

### F-136

**The first GASS capture attempt missed the applicable-item controls** · Corrected capture · Documentation. Suggested priority Low.

Observed. The first GASS capture attempt stopped at the form release text and produced no usable step image. In the later completed walkthrough, the capture targeted the visible Applicable item on the completed form control and showed the selected item and saved revisions.

Reader or process impact. A guide would miss the choice that controls which awarded-points field appears.

Suggested next action. Capture the applicable-item control and its resulting field for each covered GASS variation.

[Item 21 captured choice](assets/screenshots/short-guides/professional-appointment-monitoring-verified-mfa-shared-gass-item21-choice-2026-12-02.png) · [Item 20 captured choice](assets/screenshots/short-guides/professional-appointment-monitoring-verified-mfa-shared-gass-item20-choice-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-signed-monitoring-and-lifestyle-plans).

### F-137

**The issuer’s permission status shares a container with signing controls** · Corrected capture · Documentation. Suggested priority Low.

Observed. The first attempt to capture Client permission recorded selected the whole request, including the nested signing controls. The capture check rejected that image. Focused captures show the client receipt and the issuer’s action separately.

Reader or process impact. A broad capture can include fields outside the instruction being illustrated.

Suggested next action. Use the focused receipt and action images. Consider presenting the permission status in its own visual element for easier reading and capture.

[Client permission receipt](assets/screenshots/short-guides/professional-certificate-verification-lifecycle-visible-client-permission-saved-2026-12-02.png) · [Issuer action](assets/screenshots/short-guides/professional-certificate-verification-lifecycle-visible-issue-link-button-2026-12-02.png) · [Certificate issuer walkthrough](manuals/03-clinical-workflows-and-prescribing.md#checked-certificate-verification-permission-and-link-status).

### F-138

**Withdrawal uses different wording in the portal and on the verification page** · Observed · Solutions and Design. Suggested priority Medium.

Observed. After the adult client chose Withdraw permission, their portal displayed Permission declined. The issuer saw Client declined permission. The previously valid external link displayed Verification permission was revoked. A separate first-time refusal also displayed Permission declined in the portal and Client declined permission for the issuer.

Reader or process impact. The word declined can make a withdrawal look like a request that was refused from the start.

Suggested next action. Distinguish a declined request from withdrawal of recorded permission in the interface and the walkthroughs.

[Withdraw permission](assets/screenshots/short-guides/professional-certificate-verification-lifecycle-visible-client-withdraw-2026-12-02.png) · [Client result](assets/screenshots/short-guides/professional-certificate-verification-lifecycle-visible-client-withdraw-saved-2026-12-02.png) · [Verification page](assets/screenshots/short-guides/professional-certificate-verification-lifecycle-visible-public-revoked-2026-12-02.png) · [Certificate sharing walkthrough](personas/09-client-patient-and-guardian.md#checked-certificate-sharing-for-an-adult-client).

### F-139

**The certificate request shows only part of longer recipient and purpose values before signing** · Observed · Design and Engineering. Suggested priority Medium.

Observed. In the checked issuer form, Intended recipient showed only the start of the fictional recipient. Purpose of verification displayed the last two lines of the entered purpose. The saved request row displayed the complete text.

Reader or process impact. An issuer may need to move through a field to review everything the client will see before signing.

Suggested next action. Give the labels and fields separate space, and show the full recipient and purpose in a review step before signing.

[Recipient field](assets/screenshots/short-guides/professional-certificate-verification-lifecycle-visible-request-recipient-2026-12-02.png) · [Purpose field](assets/screenshots/short-guides/professional-certificate-verification-lifecycle-visible-request-purpose-2026-12-02.png) · [Saved request](assets/screenshots/short-guides/professional-certificate-verification-lifecycle-visible-request-pending-2026-12-02.png) · [Certificate request walkthrough](manuals/03-clinical-workflows-and-prescribing.md#checked-certificate-verification-permission-and-link-status).

### F-140

**Certificate status captures lost readability at slide scale** · Corrected capture · Documentation. Suggested priority Low.

Observed. An initial full-width capture placed the revoked notice in a 0.140-inch-high image on the editable deck. A focused browser capture retained the same complete status text.

Reader or process impact. A reviewer could read the status in the original image but had to zoom in the slide.

Suggested next action. Capture the bounds of the status text directly and keep its exact wording in selectable slide text.

[Earlier full-width notice](assets/screenshots/short-guides/professional-certificate-verification-lifecycle-visible-public-revoked-2026-12-02.png) · [Evidence](assets/screenshots/short-guides/professional-certificate-verification-lifecycle-focused-public-revoked-2026-12-02.png).

### F-141

**Issued certificate links lose their copy and open controls after reload** · Observed · Solutions and Design. Suggested priority Medium.

Observed. The issue result told the issuer to copy the link before leaving and confirmed that the link was copied. After reload, the request still showed Verification link issued. The copy, verification page and QR printout controls were absent.

Reader or process impact. An issuer who leaves before copying the link has no recovery action on the issued request row.

Suggested next action. Keep the copy-before-leaving instruction prominent and explain the authorized next step on the issued row when the link was never retained.

[Copy-before-leaving instruction](assets/screenshots/short-guides/professional-certificate-verification-lifecycle-focused-issuer-copy-warning-2026-12-02.png) · [Clipboard confirmation](assets/screenshots/short-guides/professional-certificate-verification-lifecycle-focused-issuer-copy-confirmed-2026-12-02.png) · [Reloaded result](assets/screenshots/short-guides/professional-certificate-verification-lifecycle-focused-author-issued-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-certificate-verification-permission-and-link-status).

### F-142

**Expired certificate sharing requests disappear from the client list** · Observed · Solutions and Design. Suggested priority Low.

Observed. On the checked adult client account, Certificate sharing kept a current request visible but excluded the expired request. The issuer could see Request expired for the same aged synthetic request.

Reader or process impact. A client looking for a previously reviewed request may need to ask the clinic why it is no longer on the list.

Suggested next action. Consider explaining that the portal shows current requests and tell clients how to ask about an earlier request.

[Current request still visible](assets/screenshots/short-guides/professional-certificate-verification-expiry-focused-client-expiry-current-request-2026-12-02.png) · [Issuer expiry row](assets/screenshots/short-guides/professional-certificate-verification-expiry-focused-issuer-expired-request-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-certificate-link-expiry-and-unrecognized-links).

### F-143

**Prescription review clears fields when signing MFA is missing** · Observed · Clinical Solutions and Engineering. Suggested priority Medium.

Observed. A qualified synthetic psychiatrist without MFA enrollment could open Draft revision 1 and enter a clinical review. Record clinical review displayed Review access or MFA changed. The local fields were cleared. The review panel offered no verification action. The attempted review did not save. In a separate empty assigned chart, the same account could select Enable signing and verify MFA. That action was absent from the checked chart with only a structured prescription draft.

Reader or process impact. The psychiatrist has to find the signing setup and re-enter the decision and reason before finishing the review.

Suggested next action. Show the signing requirement before entry and provide the account verification path from this panel.

[Review action](assets/screenshots/short-guides/professional-psychiatrist-structured-medication-retry-review-open-2026-12-02.png) · [Draft revision](assets/screenshots/short-guides/professional-psychiatrist-structured-medication-retry-review-revision-2026-12-02.png) · [MFA message](assets/screenshots/short-guides/professional-psychiatrist-structured-medication-retry-review-mfa-required-2026-12-02.png) · [Signing setup control](assets/screenshots/short-guides/professional-psychiatrist-structured-medication-native-enable-signing-2026-12-02.png).

### F-144

**The first prescription review captures missed part of the action and its confirmation** · Corrected capture · Documentation. Suggested priority Low.

Observed. The first successful browser walkthrough produced a clipped Record clinical review control and pictured Draft revision 1 in place of the saved review message. A focused replay captured the complete action and Clinical review recorded. The draft remains unsigned.

Reader or process impact. The first images could leave readers unsure which action was used and what confirmed that the review saved.

Suggested next action. Check the rendered screenshot after the review refresh and capture the visible action and confirmation separately.

[Complete review control](assets/screenshots/short-guides/professional-psychiatrist-structured-medication-native-review-record-2026-12-02.png) · [Saved review message](assets/screenshots/short-guides/professional-psychiatrist-structured-medication-native-review-recorded-2026-12-02.png).

### F-145

**Issued prescription printing and medication reconciliation have different access requirements** · Verified role boundary · Clinical Solutions and Documentation. Suggested priority Low.

Observed. The checked Psychologist, Psychotherapist, Counselor and Coach accounts could open the issued prescription for printing. Medication reconciliation was absent from the document actions and the checked page showed This page isn’t available.

Reader or process impact. A reader who can print the issued prescription may still need an authorized prescriber to record medication status.

Suggested next action. Describe the two access paths beside the document actions and identify who can reconcile medication status.

[Print action](assets/screenshots/short-guides/professional-prescription-reconciliation-role-boundaries-psychologist-print-link-2026-12-02.png) · [Unavailable reconciliation](assets/screenshots/short-guides/professional-prescription-reconciliation-role-boundaries-psychologist-medication-result-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-issued-prescription-and-medication-reconciliation-access).

### F-146

**Specialty visit assignments can leave prescription workflows unavailable** · Verified role boundary · Clinical Solutions and Engineering. Suggested priority Medium.

Observed. The checked Neurologist, Registered nutritionist-dietitian, Medical acupuncturist and Lifestyle medicine physician accounts had a confirmed visit in My schedule. Clinical history, the issued prescription print view and Medication reconciliation each showed This page isn’t available.

Reader or process impact. The schedule shows a valid assignment. The same generic message on three separate pages gives the professional little guidance on how to obtain the issued prescription or request a medication status change.

Suggested next action. Confirm the intended access for each specialty, distinguish missing care access from an unavailable page where disclosure is appropriate, and give eligible roles the approved route for a prescription copy or prescriber handoff.

[My schedule](assets/screenshots/short-guides/professional-prescription-reconciliation-specialty-boundaries-retry-neurologist-assigned-schedule-2026-12-02.png) · [Unavailable print view](assets/screenshots/short-guides/professional-prescription-reconciliation-specialty-boundaries-retry-neurologist-print-result-2026-12-02.png) · [Unavailable reconciliation](assets/screenshots/short-guides/professional-prescription-reconciliation-specialty-boundaries-retry-neurologist-medication-result-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-prescription-access-after-an-assigned-specialty-visit).

### F-147

**Certificate verification link appeared only for the checked issuer** · Verified role boundary · Clinical Solutions and Documentation. Suggested priority Low.

Observed. Four checked clinicians with active care access could open the issued consultation certificate. Only its issuer saw the Certificate verification link. Four other checked specialty accounts saw their confirmed visits but could open neither the issued certificate nor its verification workspace.

Reader or process impact. A clinician who can print another issuer’s certificate may have no on-page cue about whom to ask if someone needs permission to verify it.

Suggested next action. Describe the separate issuer workflow beside the print guidance and explain how to contact the issuer through the approved care team process.

[My schedule](assets/screenshots/short-guides/professional-certificate-verification-assigned-role-boundaries-neurologist-assigned-schedule-2026-12-02.png) · [Printed certificate](assets/screenshots/short-guides/professional-certificate-verification-assigned-role-boundaries-psychologist-print-outcome-2026-12-02.png) · [Unavailable verification](assets/screenshots/short-guides/professional-certificate-verification-assigned-role-boundaries-psychologist-verification-outcome-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-certificate-verification-access-for-assigned-professionals).

### F-148

**Independent certificate draft confirmation refers to sharing** · Observed · Clinical Solutions and Engineering. Suggested priority Low.

Observed. The checked Psychologist and Psychiatrist accounts saved an unsigned consultation certificate. The message said Draft saved. Open its exact revision before sharing. Each reopened draft offered Review certificate issuance and neither workflow required supervisor co-sign.

Reader or process impact. The confirmation suggests a sharing step that does not occur in the independent issuance workflow.

Suggested next action. Use a confirmation that tells independent issuers to reopen the exact revision before reviewing issuance. Keep sharing wording for drafts that require a named supervisor.

[Draft saved confirmation](assets/screenshots/short-guides/professional-certificate-verification-independent-issuers-psychologist-save-confirmation-2026-12-02.png) · [Review certificate issuance](assets/screenshots/short-guides/professional-certificate-verification-independent-issuers-psychologist-separate-issue-control-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-independent-certificate-issuance-and-verification).

### F-149

**Full-width certificate status captures rendered with very small text** · Fixed in guide · Documentation. Suggested priority Low.

Observed. The first Psychologist and Psychiatrist deck exports scaled the full-width signing and verification status screenshots to fit a slide. Short messages and the client permission window were hard to read.

Reader or process impact. Readers could miss the confirmation that issuance succeeded or the difference between awaiting permission and permission recorded.

Suggested next action. Use the focused capture of each complete status message. Check it in the browser and in the slide export before publishing.

[Focused signing confirmation](assets/screenshots/short-guides/professional-certificate-verification-independent-issuers-psychologist-signed-certificate-2026-12-02.png) · [Focused permission status](assets/screenshots/short-guides/professional-certificate-verification-independent-issuers-psychologist-issuer-sees-permission-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-independent-certificate-issuance-and-verification).

### F-150

**Certificate signing MFA link returned both checked accounts to My schedule** · Observed · Identity and Clinical Solutions. Suggested priority Medium.

Observed. The checked Counselor and Coach could save and reopen an unsigned appointment certificate. Both saw Complete MFA enrollment before signing and Complete signing MFA. The link returned each account to My schedule without opening MFA enrollment. Clinical history showed Enable signing and verify MFA for the checked Counselor. The checked Coach did not see that action.

Reader or process impact. The in-context link leaves the professional away from the unsigned certificate without completing the required MFA enrollment. The nearby recovery action also differs by role.

Suggested next action. Route eligible accounts to actual MFA enrollment or show the precise prerequisite and supported recovery route. Give the professional a clear way to return to the exact unsigned certificate.

[Coach appointment MFA link](assets/screenshots/short-guides/professional-certificate-counselor-coach-signing-availability-coach-complete-signing-mfa-2026-12-02.png) · [Coach returned to My schedule](assets/screenshots/short-guides/professional-certificate-counselor-coach-signing-handoff-coach-signing-handoff-destination-2026-12-02.png) · [Counselor Clinical history recovery](assets/screenshots/short-guides/professional-certificate-counselor-coach-signing-availability-counselor-history-signing-recovery-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-counselor-and-coach-appointment-certificate-paths).

### F-151

**Sandbox training setup gives a generic unavailable message on the operational installation** · Verified installation boundary · Operations and Documentation. Suggested priority Low.

Observed. The checked Company administrator could open Company setup. The operational installation’s Sandbox training page showed This page isn’t available. The setup page requires a sandbox installation.

Reader or process impact. Someone looking for the training setup may read the unavailable page as a missing Company administrator grant.

Suggested next action. Point Company administrators to the approved training installation in onboarding and use its separate entry link where configured.

[Unavailable result](assets/screenshots/short-guides/company-administrator-native-setup-navigation-training-unavailable-or-redirect-2026-12-02.png) · [Evidence](manuals/11-configurations-and-reference.md#checked-company-administrator-setup-and-access).

### F-152

**Workspace previews require Platform Master access** · Verified role boundary · Platform Solutions and Documentation. Suggested priority Low.

Observed. The checked Company administrator could open Company setup. Preview staff workspaces showed This page isn’t available. The preview is scoped to Platform Master access.

Reader or process impact. Company administrators who expect the preview can reach a generic unavailable page without finding who can provide the preview.

Suggested next action. Document the Platform Master requirement in the navigation and provide the approved route to request or arrange a preview.

[Unavailable result](assets/screenshots/short-guides/company-administrator-native-setup-navigation-workspace-preview-unavailable-or-redirect-2026-12-02.png) · [Evidence](manuals/11-configurations-and-reference.md#checked-company-administrator-setup-and-access).

### F-153

**Calendar preview counts unresolved events without identifying them in the summary** · Observed · Institutional Solutions and Documentation. Suggested priority Low.

Observed. The checked calendar preview showed one exact match and one unresolved event. The visible preview showed totals and offered Edit appointment references.

Reader or process impact. An administrator may need to go back to the reference editor to determine which event needs attention.

Suggested next action. Explain how to locate an unresolved event from the preview. Consider a row number or date and time that preserves the existing privacy boundary for source event details.

[Unresolved count](assets/screenshots/short-guides/company-administrator-institutional-calendar-walkthrough-sanitized-preview-unresolved-2026-12-02.png) · [Edit appointment references](assets/screenshots/short-guides/company-administrator-institutional-calendar-walkthrough-sanitized-edit-references-2026-12-02.png) · [Evidence](manuals/05-ihc-and-case-management.md#checked-institutional-calendar-import).

### F-154

**Earlier calendar manual conflated previewing and applying links** · Fixed in guide · Documentation. Suggested priority Low.

Observed. The earlier manual said Calendar previews link UTC start/end timestamps. The checked preview left the link count at zero. Apply exact matches then linked one existing appointment.

Reader or process impact. The earlier wording could lead an administrator to expect Preview calendar to save links.

Suggested next action. Describe preview and apply as separate actions whenever the calendar import is documented.

[Before applying](assets/screenshots/short-guides/company-administrator-institutional-calendar-walkthrough-sanitized-no-links-2026-12-02.png) · [Apply confirmation](assets/screenshots/short-guides/company-administrator-institutional-calendar-walkthrough-sanitized-apply-confirmed-2026-12-02.png) · [Evidence](manuals/05-ihc-and-case-management.md#checked-institutional-calendar-import).

### F-155

**The first walk-in capture stopped before the desk screen was checked** · Observed during capture · Documentation QA. Suggested priority Low.

Observed. The first Coordinator capture showed the IHC walk-in desk entry and then stopped before the desk heading was checked. In the next run, following the verified entry destination loaded IHC walk-in desk and completed the client search and appointments handoff.

Reader or process impact. The first capture alone could not establish whether the desk was available or show the next user step.

Suggested next action. Keep the verified desk and handoff screenshots together. During capture checks, wait for the expected desk page before deciding whether entry failed.

[Desk entry](assets/screenshots/short-guides/institutional-walk-in-and-today-guide-captures-retry-desk-entry-2026-12-02.png) · [Verified desk](assets/screenshots/short-guides/institutional-walk-in-and-today-guide-captures-retry-desk-heading-2026-12-02.png) · [Evidence](manuals/05-ihc-and-case-management.md#checked-ihc-today-and-walk-in-desk).

### F-156

**The IHC formulation manual omitted draft save and the ethics fields** · Documentation gap · Verified in GCP QA. Suggested priority Medium.

Observed. The earlier formulation instructions named SOAP and 5Ps. In the checked assigned visit, saving creates or updates a draft, and Finalize and lock stayed disabled while Safety review, Confidentiality limits, and Consent for this session were blank. Each field displayed Select if applicable. The checked app version requires all three selections before it can finalize this type of note.

Reader or process impact. An assigned counselor may be able to save the formulation but need help finding the review controls before finalizing.

Suggested next action. Use the verified steps for saving and returning to the draft. Evaluate adding an explanation beside Finalize and lock that points to the review fields when the control is disabled.

[Finalize and lock](assets/screenshots/short-guides/institutional-session-note-save-verified-frames-disabled-finalize-2026-12-02.png) · [Safety review](assets/screenshots/short-guides/institutional-session-note-save-verified-frames-safety-review-2026-12-02.png) · [Evidence](manuals/05-ihc-and-case-management.md#checked-institutional-session-note-drafts).

### F-157

**Sticky save controls covered parts of the first note screenshots** · Observed during capture · Documentation QA. Suggested priority Low.

Observed. Initial captures covered the SOAP text area, the 5Ps text area, the Continue draft heading, and parts of the review fields with the sticky save bar or page header. The controls were visible in the recapture after each target was centered and checked for an overlay.

Reader or process impact. A reader could have confused the sticky save controls with the field described in the instructions.

Suggested next action. Center the target, check for overlays and review the actual image before publishing an appointment note screenshot.

[Unobstructed 5Ps field](assets/screenshots/short-guides/institutional-session-note-save-verified-frames-presenting-problem-2026-12-02.png) · [Unobstructed SOAP field](assets/screenshots/short-guides/institutional-session-note-save-verified-frames-subjective-field-2026-12-02.png) · [Evidence](manuals/05-ihc-and-case-management.md#checked-institutional-session-note-drafts).

### F-158

**The draft review empty message gives no qualification context** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The neurologist, registered nutritionist-dietitian, medical acupuncturist, and lifestyle medicine physician with current specialty credentials and only their same-brand professional grants all saw No draft assessment versions need your review, below the general recording instructions. The original synthetic draft still existed in the same brand, and the pinned app limits draft approval to certain verified qualifications.

Reader or process impact. A specialty user expecting an item can read the same message as an eligible reviewer facing an empty queue and may have trouble identifying the next step.

Suggested next action. Give the current account a concise next step when draft review requires an eligible qualification, while keeping the number, identity, and content of drafts outside that account’s assignment private.

[Neurologist result](assets/screenshots/short-guides/specialty-assessment-draft-availability-verified-credentials-neurologist-draft-empty-2026-12-02.png) · [Lifestyle medicine physician draft section](assets/screenshots/short-guides/specialty-assessment-draft-availability-verified-credentials-lifestyle-medicine-physician-draft-section-2026-12-02.png) · [Evidence](manuals/04-assessments-and-specialty-tracks.md#checked-specialty-assessment-draft-availability).

### F-159

**The sign-in instructions did not show what pre-approved acceptance activates** · Resolved for the verified pre-approval flow · Documentation. Suggested priority Medium.

Observed. The sign-in instructions mentioned account creation and a granted staff role without explaining that a separate pre-approved professional invitation can activate its brand when the invited person accepts after required MFA. The walkthroughs showed that exact grant and confirmed that qualifications and scheduling readiness stayed as they were.

Reader or process impact. A new professional may stop after setting a password, wait for a second access grant after acceptance, or read the planned role as credential verification.

Suggested next action. Use separate instructions for staff-account setup, professional invitation acceptance and later readiness checks. Preserve the exact activation and planned-type messages in the guide.

[Invited-account instructions](assets/screenshots/short-guides/professional-invitation-persona-guide-native-coach-invited-account-instructions-2026-12-02.png) · [Brand-access confirmation](assets/screenshots/short-guides/professional-invitation-persona-guide-native-coach-activated-message-2026-12-02.png) · [Evidence](manuals/01-getting-started-and-mfa.md#checked-professional-invitations-and-brand-activation).

### F-160

**Reviewed assessment stays visible when its portability actions are unavailable** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. Four assigned professional accounts could read their own reviewed fictional result and find Open clinical history. The same result showed no portability release or revocation panel before or after reload. The checked app requires a current verified psychologist qualification and the applicable review and release ownership.

Reader or process impact. A professional searching for a portability action may have trouble distinguishing the clinical-history link from the workflow that changes an eligible release.

Suggested next action. Consider role-specific guidance for professionals who expect a portability action. Keep eligibility and ownership checks in place and limit guidance to the result the account can already view.

[Assigned result](assets/screenshots/short-guides/assessment-result-release-role-availability-psychiatrist-assigned-result-2026-12-02.png) · [Clinical history link](assets/screenshots/short-guides/assessment-result-release-role-availability-coach-clinical-history-link-2026-12-02.png) · [Evidence](manuals/04-assessments-and-specialty-tracks.md#checked-portability-controls-for-reviewed-assessments).

### F-161

**The generic concern task is listed for specialty charts where it is unavailable** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked confirmed sponsored visits for the Neurologist, Registered nutritionist-dietitian and Medical acupuncturist offered their own specialty chart links. The generic presenting-concern editor and Save concern category were absent. The source-derived inventory had listed that action for all three.

Reader or process impact. The general instructions for a sponsored visit can send these specialty professionals looking for a control their encounter page does not offer.

Suggested next action. Drive the documentation and in-app guidance from the actual chart type. If a program requires a presenting concern on a specialty visit, confirm where that category should be recorded before adding a step.

[Neurology chart entry](assets/screenshots/short-guides/sponsor-specialty-confirmed-chart-neurologist-clinical-chart-link-2026-12-02.png) · [Acupuncture chart entry](assets/screenshots/short-guides/sponsor-specialty-confirmed-chart-acupuncturist-clinical-chart-link-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-specialty-charts-for-confirmed-sponsored-visits).

### F-162

**The intake checklist, page heading and form title use different wording** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The inventory called the route Complete appointment intake. The checked client selected Open intake on the appointment checklist, reached a page titled Appointment intake and saw the title of the assigned return form. The portal confirmed the submitted intake before the clinic completed its separate confirmation.

Reader or process impact. A client searching for the inventory wording can miss the actual link or wonder whether the returned form belongs to the selected appointment.

Suggested next action. Use the visible Open intake and Appointment intake labels in guidance. Clarify that the title below the page heading comes from the form assigned to the visit.

[Checklist entry](assets/screenshots/short-guides/adult-booked-appointment-intake-open-intake-2026-12-02.png) · [Appointment intake heading](assets/screenshots/short-guides/adult-booked-appointment-intake-intake-heading-2026-12-02.png) · [Evidence](manuals/02-scheduling-and-hmo-operations.md#checked-appointment-intake-for-an-adult-client).

### F-163

**Appointment preparation changes the fields based on the duty station choice** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked adult client saw Do not share as the default. Headquarters hid the field office type. Field office exposed the additional choice, and Country office remained selected after Save preparation and refresh. The assigned counselor saw the client’s declaration in a read-only section.

Reader or process impact. Readers can miss the conditional field or assume their preparation is included in the appointment intake. Counselors can expect controls the preparation section does not offer.

Suggested next action. Show the default, both duty station choices, and the saved result in onboarding. Explain where the counselor can read the client’s choice.

[First screenshot](assets/screenshots/short-guides/client-preparation-and-guardian-boundary-headquarters-choice-2026-12-02.png) · [Result screenshot](assets/screenshots/short-guides/client-preparation-and-guardian-boundary-retained-field-office-2026-12-02.png) · [Evidence](manuals/05-ihc-and-case-management.md#checked-preparation-for-an-institutional-appointment).

### F-164

**Guardian authority review and linking the case leave the portal access step open** · Documentation gap · Verified in GCP QA. Suggested priority Medium.

Observed. Staff verified the fictional parent and linked the verified case to the child record. The signed-in parent still saw adult self-registration or an existing-client claim link, and no child record appeared. There was no active portal grant for the parent or child.

Reader or process impact. A guardian can finish the staff review and still be unsure how to reach the child’s record. The general proxy guide previously implied that verification enabled the protected portal workflow.

Suggested next action. Explain the staff-assisted access handoff after authority review. Name the next clinic contact or required access step without exposing a child record in the general portal.

[First screenshot](assets/screenshots/short-guides/client-preparation-and-guardian-boundary-staff-authority-reviewed-2026-12-02.png) · [Result screenshot](assets/screenshots/short-guides/client-preparation-and-guardian-boundary-unlinked-portal-guidance-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-guardian-enrollment-and-portal-access).

### F-165

**The first preparation entry screenshot omitted the visible link text** · Capture gap · Corrected in GCP QA. Suggested priority Low.

Observed. The first capture from the exact appointment showed a blank strip where the Prepare for this appointment link should appear. A repeat capture verified the visible target and shows the full link label.

Reader or process impact. A blank image leaves the reader without a visual cue for opening preparation.

Suggested next action. In future captures, verify that the exact link is unobstructed and visually check the exported first step before publishing.

[First screenshot](assets/screenshots/short-guides/client-preparation-and-guardian-boundary-prepare-link-2026-12-02.png) · [Result screenshot](assets/screenshots/short-guides/client-preparation-and-guardian-boundary-preparation-heading-2026-12-02.png) · [Evidence](manuals/05-ihc-and-case-management.md#checked-preparation-for-an-institutional-appointment).

### F-166

**Nine guardian feature pages show the same unavailable message** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The signed-in guardian with a staff-verified case and an unlinked portal saw This page isn’t available on the checked certificate sharing, evaluation reports, group appointments, lifestyle plans, nutrition summary, feedback, referral sharing, appointment offers and record copy pages. The Company administrator’s Roles and access reference identifies guardian access as Staff-assisted.

Reader or process impact. The page offers the general home page. It gives the guardian no instructions for the clinic’s staff-assisted next step.

Suggested next action. Give parents and guardians a clear route back to the clinic and explain the current staff-assisted process in onboarding. Keep feature outcomes and child records confidential.

[Example guardian result](assets/screenshots/short-guides/guardian-feature-availability-unlinked-group-appointments-2026-12-02.png) · [Administrator reference](assets/screenshots/short-guides/guardian-feature-availability-guardian-card-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-access-to-specific-features-in-the-guardian-portal).

### F-167

**The held guardian case leaves the front desk without an on-screen reviewer handoff** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked Front desk coordinator opened a guardian case and placed it on hold. The held case showed its status and history. The Review authority and Guardian consent evidence actions were absent for this account. A separately checked Company administrator could review authority.

Reader or process impact. The desk can record that the case needs attention, but the held case gives no next reviewer or route for follow-up.

Suggested next action. Show or document how the desk hands a held case to the authorized reviewer for the same brand.

[Reviewed screenshot](assets/screenshots/short-guides/guardian-enrollment-staff-desk-held-case-actions-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/guardian-enrollment-staff-reviewer-review-authority-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-guardian-enrollment-for-the-front-desk).

### F-168

**The authority decision, child record link and consent decision are separate steps** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The authorized reviewer recorded authority, separately linked the child’s client record, and then recorded a reviewed Declined decision. The authority checklist explicitly separates treatment consent. The decision was visible at Revision 1 after the case was reopened.

Reader or process impact. Staff can stop after linking the child record and mistakenly assume the consent decision was recorded.

Suggested next action. Keep the three confirmations separate and show how to reopen the consent decision after recording it.

[Reviewed screenshot](assets/screenshots/short-guides/guardian-enrollment-staff-reviewer-authority-review-checklist-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/guardian-enrollment-staff-reviewer-retained-consent-2026-12-02.png) · [Evidence](manuals/01-getting-started-and-mfa.md#checked-authority-linking-and-consent-for-a-guardian-case).

### F-169

**The full held case capture included an unnecessary fictional contact line** · Capture gap · Corrected in GCP QA. Suggested priority Low.

Observed. The full training card capture included names and a fictional contact number above the case status. The reviewed export crops the card to its On hold status and history.

Reader or process impact. The contact line distracts from the handoff state and would be inappropriate on a general training screenshot.

Suggested next action. Capture only the status, actions and result needed for the guide. Visually check the final crop before publishing.

[Reviewed screenshot](assets/screenshots/short-guides/guardian-enrollment-staff-desk-held-case-actions-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-guardian-enrollment-for-the-front-desk).

### F-170

**A confirmed specialty visit can lack ongoing care and group chart access** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked Neurologist, Registered nutritionist-dietitian, Medical acupuncturist and Lifestyle medicine physician each had a confirmed fictional couples visit. Their assigned accounts could open My schedule. Group session chart and participant addenda stayed unavailable. The corresponding administrator care rows displayed No verified brand specialty and disabled Assign or restore care access.

Reader or process impact. A booked specialty and the care-access display give different cues. Staff may mistake the care limitation for a missing booking credential or expect the specialty clinician to complete the group record.

Suggested next action. Clarify which current-care and group workflows each reviewed specialty supports. Show the authorized care handoff and explain what the care-access label represents.

[Reviewed screenshot](assets/screenshots/short-guides/group-chart-care-and-signing-neurologist-staff-secondary-care-disabled-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/group-chart-care-and-signing-neurologist-still-unavailable-after-reload-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-specialty-group-chart-and-care-assignment-availability).

### F-171

**The Coach signature button crop obscured part of the label** · Capture gap · Corrected in GCP QA. Suggested priority Low.

Observed. A narrow strip crossed the first letter in the individually captured Sign group chart button. A separate capture of the same form shows the complete name, typed confirmation and signature button controls. A focused capture of the Institutional counselor’s complete controls likewise replaced an obstructed button crop.

Reader or process impact. The isolated crop gives a poor visual cue for the action used in the signing walkthrough.

Suggested next action. Show the full signature controls when an isolated button crop obscures the label.

[Reviewed screenshot](assets/screenshots/short-guides/group-chart-care-and-signing-coach-signature-controls-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-couples-chart-signing-refusal).

### F-172

**The first institutional addenda capture omitted the account-specific empty state** · Capture gap · Corrected in GCP QA. Suggested priority Low.

Observed. The first checked institutional chart captured the Group session addenda title. A repeat capture included There are no signed group addenda from your account in this chart before any group signature was recorded.

Reader or process impact. The heading alone leaves the reader without the result that distinguishes an open empty chart from an unavailable page.

Suggested next action. Keep the complete empty-state wording with the addenda walkthrough. Use the same account and participant for follow-up checks.

[Reviewed empty addenda screenshot](assets/screenshots/short-guides/institutional-couples-chart-empty-addenda-2026-12-02.png) · [Evidence](manuals/05-ihc-and-case-management.md#checked-institutional-couples-chart-and-roster).

### F-173

**A waitlist offer creates a request that still needs clinic confirmation** · Documentation gap · Verified in GCP QA. Suggested priority High.

Observed. The older coordinator guide described an Offer Slot action and automatic confirmation. In the checked workflow, staff opened the waitlist from the cancelled appointment and selected Record offer window. The linked adult selected Request this time and saw Awaiting clinic confirmation. Staff could reopen the new request from the original cancellation, which remained cancelled.

Reader or process impact. Staff may tell the client the appointment is confirmed while the new request is still awaiting clinic action. The bare waitlist address also lacks the selected cancellation context.

Suggested next action. Teach staff to open the waitlist from the cancelled appointment. Show the 15-minute offer, the client request and the separate clinic confirmation step.

[Reviewed screenshot](assets/screenshots/short-guides/coordinator-operations-and-waitlist-record-offer-window-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/coordinator-operations-and-waitlist-adult-pending-confirmation-2026-12-02.png) · [Evidence](manuals/02-scheduling-and-hmo-operations.md#checked-waitlist-preferences-offers-and-confirmation).

### F-174

**The pricing preview can open without a connected Accounting draft** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked coordinator’s Connected workspaces page showed no available choices and still offered HMO pricing preview. The preview displayed There are no pricing drafts available under your current Accounting grants, including after refresh.

Reader or process impact. A staff member may expect a pricing draft simply because the preview link is available.

Suggested next action. Explain that draft availability depends on Accounting access and tell the front desk where to route pricing questions.

[Reviewed screenshot](assets/screenshots/short-guides/coordinator-operations-and-waitlist-no-connected-workspaces-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/coordinator-operations-and-waitlist-no-pricing-drafts-after-reload-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-coordinator-workspaces-and-reference-limits).

### F-175

**The professional directory checks type and brand while booking has its own checks** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. Find a professional showed verified professional types and brand filtering. The page states that service eligibility, availability and booking are not connected to the directory.

Reader or process impact. A matching professional in the directory may still need separate service, availability and booking checks.

Suggested next action. Direct staff from the directory to the scheduled-visit checks when they need to confirm a booking.

[Reviewed screenshot](assets/screenshots/short-guides/coordinator-operations-and-waitlist-matching-cue-2-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/coordinator-operations-and-waitlist-matching-extra-5-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-coordinator-workspaces-and-reference-limits).

### F-176

**The coordinator can read Assessment library while a separate measure workspace is unavailable** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked coordinator saw Assessment library marked Catalog reference only. The separate DSM-5-TR Standard Assessment Measures workspace displayed This page isn’t available.

Reader or process impact. Staff may treat the reference catalogue and the measure workspace as interchangeable and miss the appropriate clinical handoff.

Suggested next action. Explain which assessment resources are reference-only for the desk and where authorization for separate measure workflows comes from.

[Reviewed screenshot](assets/screenshots/short-guides/coordinator-operations-and-waitlist-assessments-cue-1-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/coordinator-operations-and-waitlist-dsm-measures-unavailable-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-coordinator-workspaces-and-reference-limits).

### F-177

**Corporate events was unavailable to the selected front desk account** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked front desk account could open its staff workspace, appointments and inquiries. Corporate events displayed This page isn’t available and offered the general home page.

Reader or process impact. A coordinator following the role inventory may expect the event workspace to open and may have no clear route to the authorized organizer.

Suggested next action. Show which role owns event planning and where a coordinator should send event requests. Check action guides against the appropriate authorized role.

[Reviewed screenshot](assets/screenshots/short-guides/coordinator-operations-and-waitlist-home-heading-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/coordinator-operations-and-waitlist-events-unavailable-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-coordinator-workspaces-and-reference-limits).

### F-178

**Declining booking conditions is a separate step from appointment intake** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. In the linked adult booking panel, Record decline saved the decision without holding the selected time. The same time was available after reloading. Accept and reserve selected time opened a request marked Awaiting clinic confirmation. The checked booked appointment intake used Review your answers and Submit intake.

Reader or process impact. A client following directions that place Record decline on the booked intake screen could miss the booking decision or assume a time was held.

Suggested next action. Place the decline action under booking conditions. Keep the no-time-reserved message visible and use a separate label for submitted appointment intake.

[Reviewed screenshot](assets/screenshots/short-guides/adult-portal-and-booking-consent-decline-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/adult-portal-and-booking-booking-pending-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-booking-decisions-in-the-linked-adult-portal).

### F-179

**The navigation crop for Nutrition summary included adjacent links** · Capture issue · Corrected. Suggested priority Low.

Observed. At the checked viewport, the Nutrition summary link broke across a line. The focused screenshot also included neighboring links. The guide now shows the linked account and the dedicated Nutrition summary heading in separate steps. The institutional Post-session feedback link had a similar wrap. Its guide uses the destination heading.

Reader or process impact. A learner could mistake the extra links for part of the Nutrition summary control.

Suggested next action. Use the account and destination heading when a link wraps in the capture. Check the link layout at the supported widths before choosing a replacement.

[Reviewed screenshot](assets/screenshots/short-guides/adult-portal-and-booking-account-heading-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/adult-portal-and-booking-nutrition-heading-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-resources-in-the-linked-adult-portal).

### F-180

**The generic feedback address gives little guidance when no link is shown** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked linked adult without a feedback item in this fixture had no feedback link from the account. The generic feedback address showed This page isn’t available and Go to home page.

Reader or process impact. A client with a generic feedback address may be unsure which visit it relates to or where to get help.

Suggested next action. Review how feedback links identify the eligible visit and how an unavailable or old link directs the client to the appropriate clinic.

[Reviewed screenshot](assets/screenshots/short-guides/adult-portal-and-booking-feedback-heading-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/adult-portal-and-booking-feedback-cue-3-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-resources-in-the-linked-adult-portal).

### F-181

**The signed-in catalog continuation still shows a Google icon** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. In the signed-in test, Continue to available times displayed a Google G and carried the selected service, session type and location to the linked account. It skipped a separate sign-in prompt and created no new appointment.

Reader or process impact. A signed-in client may read the icon as a request to sign in again or may expect a booking to be made immediately.

Suggested next action. Give the signed-in continuation an icon or label that matches the booking handoff. Keep the separate sign-in action clear for signed-out visitors.

[Reviewed screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-catalog-continue-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-catalog-linked-booking-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-service-catalog-and-available-times).

### F-182

**The empty service catalog asks a signed-in adult to sign in** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The signed-in adult saw No online-bookable services are published for this brand yet and a sentence telling them to sign in. The action was Open your client account and opened the same linked account.

Reader or process impact. The empty message may make a signed-in client think their session ended or that their clinic records are unavailable.

Suggested next action. Use the existing sign-in state to show matching guidance. Let people know how to open their account and how to contact the clinic about scheduling.

[Reviewed screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-empty-access-message-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-empty-access-open-account-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-service-catalog-and-available-times).

### F-183

**The administrator MSE form records external review and the clinician reviews a narrative separately** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The Company administrator opened Guided MSE form. Its guidance says to record externally completed clinical review for each brand and that the administrative record grants no clinical authority. Review MSE narrative was absent.

Reader or process impact. Assigning the clinician’s narrative review to the administrator creates a dead end and may make the administrative record look like a clinical review.

Suggested next action. Label the administrative and clinician tasks separately in navigation, training and the workflow inventory. Keep instructions for the clinical narrative in the professional workspace.

[Reviewed screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-mse-heading-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-mse-admin-purpose-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-clinical-administration-and-consult-reasons).

### F-184

**Saved supervision setup leaves MFA enrollment as a separate step** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The exact Company administrator confirmed the supervisor designation and named assignment. Both showed Saved. Current protected records loaded. The synthetic supervisor had yet to enroll in MFA after those saves.

Reader or process impact. A saved setup can be mistaken for immediate access to supervision work, which can delay the first review.

Suggested next action. Show the supervisor’s enrollment or readiness state next to the saved designation and assignment. Explain the remaining action in the handoff.

[Reviewed screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-designation-saved-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-assignment-saved-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-clinical-administration-and-consult-reasons).

### F-185

**An internal payout packet has separate admission, preparation and release steps** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked administrator admitted one served visit, prepared a packet, and separately confirmed internal release. Before release the packet download was unavailable. After release an internal CSV was available. The workspace describes a separate payment process.

Reader or process impact. A Prepared or Released label can be mistaken for payment status or for permission to skip a review step.

Suggested next action. Label each packet stage and explain when the internal download becomes available. Keep the transfer or payment status separate from the internal release.

[Reviewed screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-payout-review-release-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-payout-released-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-clinical-administration-and-consult-reasons).

### F-186

**The co-sign review shows a proposed change and the saved requirement has its own readback** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked administrator opened Review co-sign requirement and saw Optional change to Required in the proposed setting. A separate save produced Co-sign requirement saved. Reopening the exact professional showed Required.

Reader or process impact. Operators may treat the review as a completed setting change or confuse the setting with a co-sign on a clinical record.

Suggested next action. Keep the proposed and current setting labels distinct. Point to the separate clinical co-sign workflow for a specific record.

[Reviewed screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-cosign-review-change-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-cosign-required-after-reload-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-clinical-administration-and-consult-reasons).

### F-187

**The cropped catalog continuations cut off part of each button** · Capture issue · Corrected. Suggested priority Low.

Observed. The initial close crops in the populated and empty catalog slides cut off the right edge of both full-width actions. The revised decks show both controls at their full width.

Reader or process impact. The cropped images made it harder to recognize the full button and how it appears within the page.

Suggested next action. Keep the full control when the native button spans the form. Review the rendered slide for clipped edges before publishing.

[First reviewed screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-catalog-continue-2026-12-02.png) · [Second reviewed screenshot](assets/screenshots/short-guides/clinic-service-catalog-and-admin-empty-access-open-account-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-service-catalog-and-available-times).

### F-188

**Institutional feedback can open before an individual session is eligible** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked institutional adult could open Post-session feedback before the visit was served. The list was empty. After the exact individual visit was recorded as served, it appeared. Submitting a rating showed Rating submitted after reload, and the recorded appointment outcome stayed the same.

Reader or process impact. An empty list may leave the patient unsure whether the visit is awaiting its served status or which visit supports feedback.

Suggested next action. Explain who can see institutional feedback and when a served visit appears. Keep the feedback receipt separate from the appointment outcome.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-feedback-and-specialty-records-feedback-empty-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-feedback-and-specialty-records-feedback-submitted-after-reload-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-institutional-post-session-feedback).

### F-189

**Specialty appointment notes can offer a save that the clinic then refuses** · Observed workflow · Verified in GCP QA. Suggested priority High.

Observed. The Lifestyle medicine physician, Dietitian, Neurologist and Medical acupuncturist each had a confirmed appointment and current care in the synthetic fixture. The checked schedule rows had no direct Session notes link. Each could still open Clinical history and the scoped appointment editor. Save current draft was refused, the page reported clearing local drafts, and the checked appointment retained no note.

Reader or process impact. A professional can enter a note and only discover that the save is unavailable after committing their time to the draft.

Suggested next action. Check note-writing eligibility before displaying an editable draft. If the role cannot save, explain the missing requirement before entry and provide the clinic’s access handoff.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-feedback-and-specialty-records-specialty-notes-save-region-visual-proof-lifestyle-medicine-physician-create-draft-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-feedback-and-specialty-records-specialty-notes-save-region-visual-proof-lifestyle-medicine-physician-draft-save-refused-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-specialty-clinical-record-and-appointment-notes).

### F-190

**A tight crop of the specialty draft save hid the action behind its status text** · Capture issue · Corrected. Suggested priority Low.

Observed. The first button-only capture showed the unsaved status text instead of the full Save current draft action. The checked capture now shows the complete save area with the status and the button.

Reader or process impact. A cropped image could make learners look for a status message where the guide refers to an action.

Suggested next action. Capture the save area together when a status message and action share the same fixed region. Confirm the target is visible in the rendered deck.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-feedback-and-specialty-records-specialty-notes-save-region-visual-proof-dietitian-create-draft-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-feedback-and-specialty-records-specialty-notes-save-region-visual-proof-dietitian-draft-save-refused-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-specialty-clinical-record-and-appointment-notes).

### F-191

**The adult record download and the administrator trust pack use different actions** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. A linked adult used Request my records, waited for the exact clinic decision, then used Download encrypted records. The branch’s Company administrator used Download encrypted trust pack for consent governance records and separately reviewed the patient request.

Reader or process impact. Using the same export label for both roles makes it harder to find the right download and can conflate different contents and approval steps.

Suggested next action. Use the native export names in training and navigation. Explain the adult request status and the separate governance export scope.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-feedback-and-specialty-records-client-records-download-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-feedback-and-specialty-records-staff-trust-download-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-request-and-download-clinic-records).

### F-192

**To clear a brand age range, empty both fields and save** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. Accepted ages by brand used Save age range both to persist a range and to clear it. After both ages were cleared, reopening the same brand showed Saved range · Unspecified.

Reader or process impact. An administrator may leave one age filled or overlook the need to save after clearing the entries.

Suggested next action. Make the clear action and resulting Unspecified state easy to find beside the saved range.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-feedback-and-specialty-records-age-range-clear-guidance-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-feedback-and-specialty-records-age-range-cleared-reloaded-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-professional-age-ranges-and-record-exports).

### F-193

**A policy review can save a draft before any publication** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. For the checked Billing operating mode update, Review change displayed Save override draft. Confirm change saved the reviewed change as a draft.

Reader or process impact. The generic Confirm change action can be mistaken for publishing the change to the brand.

Suggested next action. Keep the draft state visible after confirmation and make the later publication action easy to identify.

[Reviewed screenshot](assets/screenshots/short-guides/booking-diagnostics-and-readiness-policy-override-draft-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/booking-diagnostics-and-readiness-policy-confirm-draft-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-booking-policy-dated-hours-and-biography).

### F-194

**A date-range preview and published professional hours have separate results** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked administrator previewed one ready planned window, then separately entered a publication reason and published it. The dated roster included that window afterward.

Reader or process impact. A team may tell clients that the hours are bookable as soon as the preview says ready.

Suggested next action. Distinguish ready to publish from published in the schedule and the readiness handoff.

[Reviewed screenshot](assets/screenshots/short-guides/booking-diagnostics-and-readiness-schedule-preview-ready-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/booking-diagnostics-and-readiness-schedule-published-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-booking-policy-dated-hours-and-biography).

### F-195

**The professional sees biography review status while the administrator keeps the reviewed text** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked administrator saved a reviewed private biography. The linked professional saw Professional biography · Reviewed after reloading the setup checklist.

Reader or process impact. A professional may expect the status to open the saved biography and need a clear contact for corrections.

Suggested next action. Explain where the reviewed text is maintained and who can resolve a professional’s update request.

[Reviewed screenshot](assets/screenshots/short-guides/booking-diagnostics-and-readiness-admin-biography-saved-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/booking-diagnostics-and-readiness-professional-reviewed-2026-12-02.png) · [Evidence](personas/04-psychologist-and-psychometrician.md#checked-professional-biography-status).

### F-196

**Booking diagnostics can direct the front desk to staff-assisted guardian enrollment** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The exact coordinator checked a synthetic minor with the client portal booking channel. The result displayed Use the staff-assisted guardian workflow for a minor and a link that kept the exact branch. The diagnostic created no appointment.

Reader or process impact. If staff read the diagnostic as a booking attempt, they may overlook the task that must happen first.

Suggested next action. Keep the guardian handoff and the current branch visible next to the diagnostic result.

[Reviewed screenshot](assets/screenshots/short-guides/booking-diagnostics-and-readiness-booking-diagnostics-guardian-result-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/booking-diagnostics-and-readiness-booking-diagnostics-guardian-link-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-booking-diagnostics-and-guardian-handoff).

### F-197

**Inquiries has separate actions for creating the inquiry and updating its status** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. Save inquiry created one inquiry and set its creator as the follow-up owner. The separate Save in the row retained the changed follow-up status and date. With no changes, the same row displayed No status changes to save.

Reader or process impact. A new coordinator can confuse saving the inquiry with scheduling a follow-up and miss the date.

Suggested next action. Label the row action with the status or date it changes and make the current follow-up owner easy to find.

[Reviewed screenshot](assets/screenshots/short-guides/booking-diagnostics-and-readiness-inquiry-saved-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/booking-diagnostics-and-readiness-follow-up-due-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-booking-diagnostics-and-guardian-handoff).

### F-198

**Headache score preparation and clinical publication belong to different roles** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The administrator saw Prepare headache score capture and could save the instrument draft. The neurologist saw Review headache score capture and could publish or retire it. Each role lacked the other role’s draft or signing controls.

Reader or process impact. The original inventory used the clinical review title for administration and listed draft and retirement in the wrong role. Staff relying on those labels could look in the wrong screen.

Suggested next action. Show the reviewer and next action in the administrator receipt. Preserve the exact workspace names in help and test inventories.

[Reviewed screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-headache-admin-draft-saved-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-headache-clinical-published-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-booking-channel-policy-and-clinical-governance).

### F-199

**Retirement disables new headache score capture and preserves signed history** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked neurologist retired the published instrument. The appointment no longer offered new capture and still showed its existing signed score in Headache score history.

Reader or process impact. Staff may expect retirement to erase a signed record and misread the retained history.

Suggested next action. Keep the effect on future capture and signed history clear in the retirement confirmation.

[Reviewed screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-headache-clinical-retired-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-headache-retained-history-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-headache-score-governance-and-diagnostic-orders).

### F-200

**Pausing a diagnostic order set preserves existing signed orders** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The administrator reopened the same brand and saw Ordering off at revision 2. The assigned neurologist could still see the existing order awaiting a result. The workspace no longer offered New order draft.

Reader or process impact. A paused catalog may be mistaken for cancellation of individual signed orders.

Suggested next action. State which action is paused near the revision and preserve a visible route to existing order results.

[Reviewed screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-diagnostic-ordering-off-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-diagnostic-professional-existing-order-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-booking-channel-policy-and-clinical-governance).

### F-201

**An incoming HMO referral is saved before any appointment is reserved** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The scoped coordinator used Save incoming referral. The queue receipt said Scheduling is still pending, and the checked referral had no linked appointment.

Reader or process impact. Staff could mistake a saved referral for a confirmed booking when handing the case to the next team.

Suggested next action. Keep the scheduling status and next responsible role visible on the queue receipt.

[Reviewed screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-capture-save-referral-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-capture-referral-saved-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-hmo-referral-capture-and-held-slot-confirmation).

### F-202

**Missing authorization blocks HMO confirmation and keeps the exact hold active** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The scoped coordinator tried to confirm the held slot without the required reviewed letter. Confirmation was blocked. Prepare request produced a clinic follow-up message and preserved the same hold.

Reader or process impact. The prepared message may be mistaken for an outgoing notification or for a confirmed appointment.

Suggested next action. Show the current hold and the delivery action beside the prepared message.

[Reviewed screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-authorization-required-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-authorization-follow-up-prepared-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-hmo-referral-capture-and-held-slot-confirmation).

### F-203

**HMO appointment confirmation is checked on the refreshed request board** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The scoped coordinator verified the reviewed letter, confirmed the exact held slot and saw Confirmed on that request after reopening the brand. The confirmation panel’s temporary receipt was unsuitable as durable screenshot evidence.

Reader or process impact. A coordinator who misses the temporary receipt may repeat the action or confuse booking status with notification delivery.

Suggested next action. Keep a durable confirmation indicator with a clear link to the separate delivery status.

[Reviewed screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-verify-and-confirm-held-slot-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-clinic-confirmation-recorded-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-hmo-referral-capture-and-held-slot-confirmation).

### F-204

**Booking channel review retains the draft before a separate publication** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. Review channel policy showed the exact proposed choices. Back to editing retained the selected portal setting. Only Publish channel policy saved the revision.

Reader or process impact. An administrator can finish review and expect the new booking choices to be available immediately.

Suggested next action. Align the review heading and action label with the draft state and surface the published revision in the editor.

[Reviewed screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-channels-back-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-channels-published-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-booking-channel-policy-and-clinical-governance).

### F-205

**A contact-only service moves from online booking to the clinic contact section** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. After publication for the exact synthetic service, the brand’s portal displayed it in Contact the clinic to book and omitted it from the online service picker. The staff picker also honored the approved booking method.

Reader or process impact. A learner who checks only the online picker may report that the service disappeared.

Suggested next action. Explain where clients will see a contact-only service and how the reviewed method changes the staff picker.

[Reviewed screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-channels-preview-contact-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-portal-contact-heading-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-booking-channel-policy-and-clinical-governance).

### F-206

**Diagnostic controls and an HMO status message needed different screenshot crops** · Capture issue · Corrected. Suggested priority Low.

Observed. A focus marker crossed the lettering in the diagnostic order-set controls. The HMO authorization warning crop included a long strip of adjacent content, making the intended copy too small on the slide.

Reader or process impact. Readers could miss the exact action or the authorization prerequisite while following the guide.

Suggested next action. Capture the diagnostic controls after moving focus away from entry fields. Limit the HMO crop to the warning paragraph and verify it at slide scale.

[Reviewed screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-diagnostic-pause-orders-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/referral-authorization-and-governed-settings-authorization-required-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-booking-channel-policy-and-clinical-governance).

### F-207

**Formulary preparation and publication use separate workspaces** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The Company administrator saved an entry for clinical review without publishing it. The assigned psychiatrist opened the exact prepared item and marked the reviewed version Published.

Reader or process impact. The shared review wording in the earlier inventory could direct administrators to a publication action that only the reviewer can use.

Suggested next action. Show the next reviewer and the draft state in the preparation receipt. Keep the two workspace names consistent across navigation and help.

[Reviewed screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-admin-formulary-review-receipt-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-psychiatrist-formulary-published-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-formulary-preparation-and-corporate-events).

### F-208

**The formulary review page can open with no available brands** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The separately verified Neurologist and Lifestyle medicine physician accounts reached Review formulary entries and saw No brands are available for this activity. Neither showed the publication or worksheet controls.

Reader or process impact. The empty directory may look like a missing brand assignment to clinicians whose brand assignment is valid for their own work.

Suggested next action. Explain that the checked review requires a verified psychiatrist and that workbook preparation belongs in administration.

[Reviewed screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-neurologist-formulary-no-brands-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-lifestyle-physician-formulary-no-brands-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-formulary-availability).

### F-209

**The worksheet preview and worksheet preparation give different results** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. Preview worksheet showed two ready rows. Prepare worksheet entries returned a separate receipt for two entries prepared for clinical review. Both entries remained unpublished.

Reader or process impact. A learner could read the preview as saved work or the preparation receipt as a publication.

Suggested next action. Keep the ready, prepared and published states visible at each handoff.

[Reviewed screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-admin-formulary-rows-ready-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-admin-formulary-batch-prepared-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-formulary-preparation-and-corporate-events).

### F-210

**Statutory evidence readback masks the identifier and retains the revocation revision** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The scoped coordinator verified a synthetic evidence record and saw only its number ending on readback. Revoking the evidence produced revision 2, which remained visible after reopening.

Reader or process impact. The coordinator needs both the masked record and current revision to distinguish a completed withdrawal from a temporary confirmation.

Suggested next action. Keep the verification state and revision visible together. Give staff a clear place to review the current masked identifier.

[Reviewed screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-statutory-revised-masked-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-statutory-revocation-reloaded-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-statutory-benefit-evidence-and-event-access).

### F-211

**Corporate event actions lead to a generic unavailable page for the checked coordinator** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The exact Front desk coordinator saw This page isn’t available for the event workspace. A separate Company administrator for the same branch created a draft, published a check-in link and managed the reviewed charge.

Reader or process impact. A generic unavailable page makes a role handoff look like a broken link.

Suggested next action. Describe the organization’s event-management role in the navigation and staff handoff. Review the wording shown when a coordinator receives the link.

[Reviewed screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-corporate-unavailable-coordinator-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-corporate-events-heading-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-statutory-benefit-evidence-and-event-access).

### F-212

**Corporate event scheduling and check-in link publication are separate actions** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The administrator saved a scoped event draft, scheduled it, then published a separate check-in link. Anonymous check-in persisted through one retry. The link was unavailable after revocation, and cancellation left the event in Cancelled on reload.

Reader or process impact. The event team may assume a draft has reached guests or that link revocation has cancelled the event.

Suggested next action. Keep the event state and the public check-in link state visible together near event actions.

[Reviewed screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-corporate-draft-status-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-corporate-published-check-in-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-formulary-preparation-and-corporate-events).

### F-213

**A reviewed corporate event charge can be withdrawn in a later revision** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The administrator recorded a reviewed charge for a completed event and verified it after reload. The separate withdrawal removed the active reviewed charge and retained the two revisions in history.

Reader or process impact. An event owner needs to distinguish the withdrawal of a charge from cancellation of the event.

Suggested next action. Show the charge state and event state together and identify which revision appears on readback.

[Reviewed screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-corporate-charge-saved-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-corporate-charge-withdrawn-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-formulary-preparation-and-corporate-events).

### F-214

**Focus markers crossed two corporate event action labels in the initial crops** · Capture issue · Corrected. Suggested priority Low.

Observed. The initial Publish check-in link and Save reviewed charge crops retained a focus marker across the first letter. The repeat capture showed both controls after focus left their entry fields.

Reader or process impact. The tight image can make a key control look different from the label named in the guide.

Suggested next action. Review the click target at slide scale and recapture if the neighboring field competes with the action label.

[Reviewed screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-corporate-publish-check-in-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/formulary-statutory-and-corporate-workflows-corporate-save-charge-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-formulary-preparation-and-corporate-events).

### F-215

**Evaluation intake uses one message for assignment or session verification** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked lead psychologist already had the assigned client. An unverified session displayed Current evaluation access could not be verified. The same lead opened the exact intake when the session was verified.

Reader or process impact. The same message points the reader toward both assignment and session verification even when only the session is at issue.

Suggested next action. If that distinction is available in the workspace, direct the learner to the verification step without losing the selected case or client.

[Reviewed screenshot](assets/screenshots/short-guides/evaluation-signoff-and-payment-evidence-psychologist-verified-session-required-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/evaluation-signoff-and-payment-evidence-lead-open-case-2026-12-02.png) · [Evidence](personas/04-psychologist-and-psychometrician.md#checked-evaluation-scores-drafts-and-signatures).

### F-216

**The psychometrician and lead psychologist draft different report sections** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The assigned psychometrician saved the testing sections, then the lead added clinical content. The tester could still see their own sections and did not see the checked lead interpretation.

Reader or process impact. The same report title can make members of the team expect the same sections or mistake the handoff for missing content.

Suggested next action. Identify the current contributor and visible sections at the top of the report, with the next required action.

[Reviewed screenshot](assets/screenshots/short-guides/evaluation-signoff-and-payment-evidence-tester-assessment-procedures-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/evaluation-signoff-and-payment-evidence-psychologist-integration-2026-12-02.png) · [Evidence](personas/04-psychologist-and-psychometrician.md#checked-evaluation-scores-drafts-and-signatures).

### F-217

**Evaluation signatures follow a specific order on the same report revision** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked report initially showed Awaiting psychometrician signature and no lead signing control. After the psychometrician signed, the lead signed the same revision. Both signatures persisted after reload.

Reader or process impact. A clinician can mistake a completed draft for a report ready for their signature or ask a tester to sign a different revision.

Suggested next action. Keep the exact revision and current signature role visible beside the signing action and the handoff.

[Reviewed screenshot](assets/screenshots/short-guides/evaluation-signoff-and-payment-evidence-tester-signed-handoff-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/evaluation-signoff-and-payment-evidence-lead-both-signatures-2026-12-02.png) · [Evidence](personas/04-psychologist-and-psychometrician.md#checked-evaluation-scores-drafts-and-signatures).

### F-218

**Recording payment evidence leaves external settlement unverified** · Observed workflow · Verified in GCP QA. Suggested priority High.

Observed. The checked coordinator and finance officer each recorded one partial receipt for the selected appointment. Both saw Evidence recorded. External settlement has not been verified by this app.

Reader or process impact. Staff may treat an evidence entry as cash collection or a verified settlement when reporting the appointment status.

Suggested next action. Use the evidence and external-settlement distinction in the payment workspace, help and finance handoffs.

[Reviewed screenshot](assets/screenshots/short-guides/evaluation-signoff-and-payment-evidence-clinic-finance-payment-record-action-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/evaluation-signoff-and-payment-evidence-clinic-finance-payment-record-saved-2026-12-02.png) · [Evidence](personas/08-hmo-billing-and-finance-officer.md#checked-appointment-payment-evidence-and-add-ons).

### F-219

**Payment corrections add a reversal and retain the original entry** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. Each checked role added one reversal of the exact entry. The original remained in the append-only history, the tracked amount changed and the app explicitly said no money is moved.

Reader or process impact. A staff member may reverse the wrong entry or tell a client that a refund has occurred.

Suggested next action. Show the original and reversal together and keep the external refund process separate from the tracking receipt.

[Reviewed screenshot](assets/screenshots/short-guides/evaluation-signoff-and-payment-evidence-coordinator-payment-append-only-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/evaluation-signoff-and-payment-evidence-coordinator-payment-reversal-ledger-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-appointment-payment-evidence-and-add-ons).

### F-220

**Voiding an additional service removes it from the active total** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. Each checked role added the service and confirmed its total in the printable statement. The separate void removed the active charge, retained the correction history and removed the printable statement action for the empty additional-services total.

Reader or process impact. A learner could keep using a copy printed before the correction or assume the void changed the separate payment evidence.

Suggested next action. Surface the changed additional-services total and its effect on a previously printed statement at the point of correction.

[Reviewed screenshot](assets/screenshots/short-guides/evaluation-signoff-and-payment-evidence-clinic-finance-addons-confirmed-total-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/evaluation-signoff-and-payment-evidence-clinic-finance-addons-voided-2026-12-02.png) · [Evidence](personas/08-hmo-billing-and-finance-officer.md#checked-appointment-payment-evidence-and-add-ons).

### F-221

**Instrument approvals opens for an assigned tester without approval authority** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The assigned psychometrician saw the instrument approval heading, an explicit no-brand authority message and a return link. Only the checked lead with brand approval authority had the record action.

Reader or process impact. The approvals title can suggest that a tester is expected to update the catalog before opening the scorebook.

Suggested next action. Label the tester entry with the role’s actual task and show a clear handoff for a missing approved edition.

[Reviewed screenshot](assets/screenshots/short-guides/governance-and-professional-schedules-tester-instrument-no-authority-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/governance-and-professional-schedules-tester-instrument-back-2026-12-02.png) · [Evidence](personas/04-psychologist-and-psychometrician.md#checked-instrument-governance-and-turnaround).

### F-222

**Approving and retiring an instrument use the same record button** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The lead used Record instrument approval to publish revision 1 and to record retirement in revision 2. Clearing the availability checkbox removed the edition from the assigned tester’s scorebook picker. At the checked desktop width, the checkbox appeared above and well to the right of its label.

Reader or process impact. The button label alone does not tell the approver that a revision will remove the edition from future score entry.

Suggested next action. Place the checkbox beside its label. Show whether the revision is an approval or retirement and give the expected picker result beside the confirmation.

[Reviewed screenshot](assets/screenshots/short-guides/governance-and-professional-schedules-lead-instrument-unchecked-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/governance-and-professional-schedules-lead-instrument-retired-2026-12-02.png) · [Evidence](personas/04-psychologist-and-psychometrician.md#checked-instrument-governance-and-turnaround).

### F-223

**The turnaround report distinguishes restricted aggregate values and access** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The authorized lead ran the report for two closed Manila months and both showed Withheld for privacy. The assigned psychometrician had no report link and received the generic unavailable page from a direct link. The checked administrator also received the unavailable page.

Reader or process impact. A withheld measure may be mistaken for zero, and an assigned tester may mistake the direct-link result for a broken report.

Suggested next action. Explain the withheld state near the report results and point assigned testers to the clinic’s authorized reporting handoff without exposing report contents.

[Reviewed screenshot](assets/screenshots/short-guides/governance-and-professional-schedules-lead-turnaround-two-months-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/governance-and-professional-schedules-tester-turnaround-unavailable-2026-12-02.png) · [Evidence](personas/04-psychologist-and-psychometrician.md#checked-instrument-governance-and-turnaround).

### F-224

**My schedule keeps upcoming assignments separate from client history** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked professional schedule displayed an explicit empty message before an upcoming assignment. The separate link to assigned clients and session history was visible in the empty state. A confirmed teleconsult later displayed its brand, location, mode and status.

Reader or process impact. A clinician who sees an empty schedule may conclude that there are no assigned clients or past sessions.

Suggested next action. Keep the date scope in the empty message and position the client and session history link nearby.

[Reviewed screenshot](assets/screenshots/short-guides/governance-and-professional-schedules-psychiatrist-empty-confirmed-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/governance-and-professional-schedules-psychiatrist-assigned-client-history-2026-12-02.png) · [Evidence](personas/03-psychiatrist-and-prescriber.md#checked-professional-schedule-states).

### F-225

**Institutional counselor has two distinct ways to continue from My schedule** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked ADB institutional counselor had both the exact confirmed appointment row’s Session notes link and a separate Open IHC Today link.

Reader or process impact. The same page can send the learner into the appointment note or the institutional queue, which serve different tasks.

Suggested next action. Distinguish appointment-level notes from the institutional queue in the link descriptions and role onboarding.

[Reviewed screenshot](assets/screenshots/short-guides/governance-and-professional-schedules-ihc-professional-visit-session-notes-link-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/governance-and-professional-schedules-ihc-professional-institutional-today-link-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-professional-schedule-states).

### F-226

**Confirmed lifestyle medicine schedule row lacks the ordinary Session notes link** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked lifestyle medicine physician could see the confirmed online teleconsult in My schedule. The row did not show the Session notes link present in the six checked general or institutional schedule roles.

Reader or process impact. A lifestyle physician using a general schedule guide could assume the appointment is unavailable when its confirmed row is visible.

Suggested next action. Label the next supported clinical workflow for this appointment type from the same row where appropriate. Confirm the intended handoff with Solutions.

[Reviewed screenshot](assets/screenshots/short-guides/governance-and-professional-schedules-lifestyle-medicine-physician-visit-status-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/governance-and-professional-schedules-psychologist-visit-session-notes-link-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-professional-schedule-states).

### F-227

**The same shared care plan empty message follows two different states** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. Five checked treating roles saw the same empty message before the case manager shared a plan and after the case manager removed their plan membership. The underlying current care assignment stayed active.

Reader or process impact. A clinician who was expecting a coordination task may be unable to tell whether it has yet to be shared or whether a previous sharing decision changed.

Suggested next action. Review whether the page can safely indicate the current sharing status or provide a case management handoff without exposing plan contents.

[Reviewed screenshot](assets/screenshots/short-guides/shared-care-and-encounter-handoffs-psychiatrist-empty-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/shared-care-and-encounter-handoffs-psychiatrist-removed-membership-2026-12-02.png) · [Evidence](personas/03-psychiatrist-and-prescriber.md#checked-professional-shared-care-plan-access).

### F-228

**Shared care plan tasks belong to the case manager’s coordination workflow** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked treating roles saw the saved goal, hardship assignment stage, return-to-work status and their assigned task. Their professional pages contained no Save care plan action.

Reader or process impact. Assigned to you can imply a task completion control on the same page. The checked professional view presents the task for review.

Suggested next action. Give the treating role an explicit route to report task progress to the case manager, and say where the authoritative status is maintained.

[Reviewed screenshot](assets/screenshots/short-guides/shared-care-and-encounter-handoffs-ihc-professional-tasks-heading-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/shared-care-and-encounter-handoffs-ihc-professional-assigned-task-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-professional-shared-care-plan-access).

### F-229

**A confirmed specialty appointment does not grant shared care plan access** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. Four checked specialty accounts had their own confirmed appointment and no separate current care assignment. Each received This page isn’t available when opening the shared plan route.

Reader or process impact. The generic page makes a missing sharing or care scope hard to distinguish from an incorrect link.

Suggested next action. Give the referring team a clear handoff for cases where the specialist needs continuing care or shared plan access, without revealing plan contents.

[Reviewed screenshot](assets/screenshots/short-guides/shared-care-and-encounter-handoffs-neurologist-generic-unavailable-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/shared-care-and-encounter-handoffs-dietitian-generic-unavailable-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-professional-shared-care-plan-access).

### F-230

**Specialty no-show has a coordinator decision and a separate clinical chart link** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The exact coordinator recorded the sponsored no-show and then saved the unexcused benefit decision. The exact neurologist, nutritionist-dietitian and acupuncturist could see the same operational outcome and their own chart entry. The benefit decision and generic concern controls were absent in the specialist view.

Reader or process impact. The appointment outcome and the sponsor balance can be confused, especially when the professional and coordinator see different actions.

Suggested next action. Show the staff handoff and clarify which workspace records the benefit decision. Describe the specialist’s chart entry on the same workflow page.

[Reviewed screenshot](assets/screenshots/short-guides/shared-care-and-encounter-handoffs-neurologist-sponsor-professional-specialty-chart-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/shared-care-and-encounter-handoffs-neurologist-sponsor-staff-benefit-reload-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-sponsored-no-show-handoff).

### F-231

**The checked sponsored lifestyle encounter opens to an access alert** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. Staff recorded an unexcused no-show and the sponsored visit was counted. The checked assigned lifestyle physician had no separate current care assignment and saw a generic current encounter access alert for the same appointment.

Reader or process impact. A sign-in message can send the already signed-in clinician back through authentication when the next person to contact may be the clinic coordinator.

Suggested next action. Confirm the intended lifestyle medicine handoff for sponsored no-shows. Where the clinic can distinguish the cause, direct the clinician to the appropriate scope review.

[Reviewed screenshot](assets/screenshots/short-guides/shared-care-and-encounter-handoffs-lifestyle-medicine-physician-sponsor-professional-access-alert-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/shared-care-and-encounter-handoffs-lifestyle-medicine-physician-sponsor-staff-benefit-saved-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-sponsored-no-show-handoff).

### F-232

**A supervision request leaves its source note private by default** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The psychologist submitted a focused question and learning goal with source sharing inactive. The designated supervisor could open that request but the Read selected shared note revision button was disabled.

Reader or process impact. A supervisor may expect to read the note after assignment, or an author may avoid submitting a legitimate learning request because they think the note body will be shared.

Suggested next action. Make the difference between the question and the separately shared note revision visible before confirmation and in the recipient view.

[Reviewed screenshot](assets/screenshots/short-guides/supervision-and-monitoring-author-submitted-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/supervision-and-monitoring-supervisor-read-disabled-2026-12-02.png) · [Evidence](personas/04-psychologist-and-psychometrician.md#checked-supervision-request-and-feedback).

### F-233

**Supervisor feedback and the author’s acknowledgement are separate recorded changes** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The supervisor recorded Feedback issued on the exact request. The author opened a separate feedback review, confirmed acknowledgement, and saw Review completed actions as the next stage.

Reader or process impact. An issued or acknowledged response can be mistaken for a completed learning review.

Suggested next action. Show the expected next person and stage on the request after each confirmed change.

[Reviewed screenshot](assets/screenshots/short-guides/supervision-and-monitoring-supervisor-feedback-issued-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/supervision-and-monitoring-author-completed-actions-2026-12-02.png) · [Evidence](personas/04-psychologist-and-psychometrician.md#checked-supervision-request-and-feedback).

### F-234

**A saved physical observation can coexist with unavailable brand scoring** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked institutional counselor signed and reopened the appointment observation. Both the AIMS and GASS sections said the selected brand needed a current form and scoring release before a new score could be recorded.

Reader or process impact. A clinician may treat a scoring message as a failed measurement save or expect a release from another brand to be available.

Suggested next action. Show the brand scoring readiness separately from the saved observation and point to the applicable release handoff.

[Reviewed screenshot](assets/screenshots/short-guides/supervision-and-monitoring-ihc-professional-observations-retained-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/supervision-and-monitoring-ihc-professional-aims-missing-release-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-appointment-monitoring-and-lifestyle-plans).

### F-235

**GASS selections depend on the item from the completed form** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked released GASS form used item 21, hid item 20, and displayed restricted awards for item 21 and the weight item. The recorded result included the selected form variant and revision.

Reader or process impact. Trying to enter the full frequency range on each item could stall a learner using only a general score-entry guide.

Suggested next action. Keep the applicable form variant visible and state that the interface shows only the awards allowed for each item.

[Reviewed screenshot](assets/screenshots/short-guides/supervision-and-monitoring-psychiatrist-gass-choice-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/supervision-and-monitoring-psychiatrist-gass-weight-award-2026-12-02.png) · [Evidence](personas/03-psychiatrist-and-prescriber.md#checked-appointment-monitoring-and-lifestyle-plans).

### F-236

**A confirmed lifestyle appointment leaves ordinary note and history routes unavailable** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked lifestyle medicine account had a confirmed appointment in the schedule without a Session notes link. Direct appointment notes and clinical history entries both showed This page isn’t available, with the generic editing and signing actions absent.

Reader or process impact. A shared generic notes guide can send this clinician to a page that does not reveal which clinic workflow to use.

Suggested next action. Confirm the intended next workflow for this scope and identify it from the confirmed appointment when appropriate.

[Reviewed screenshot](assets/screenshots/short-guides/supervision-and-monitoring-lifestyle-medicine-physician-confirmed-schedule-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/supervision-and-monitoring-lifestyle-medicine-physician-appointment-unavailable-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-lifestyle-appointment-and-history-access).

### F-237

**A referral print link opens only for the exact issued revision** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked authors could save and review their draft. A print request for the unissued referral showed the generic unavailable page. The same exact author could open the printable packet after the client allowed sharing and the clinic recorded issue.

Reader or process impact. An author who opens an early print link may interpret the result as a missing referral or appointment.

Suggested next action. Include the current issue status and the appointment-notes handoff near the referral print entry where the learner has scope for it.

[Reviewed screenshot](assets/screenshots/short-guides/referral-consent-and-print-psychiatrist-before-issue-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/referral-consent-and-print-psychiatrist-open-issued-packet-2026-12-02.png) · [Evidence](personas/03-psychiatrist-and-prescriber.md#checked-referral-consent-and-print).

### F-238

**The adult portal confirms the decision separately from choosing it** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked linked adult selected Decline sharing, Allow sharing and later Withdraw permission before issue. Each choice opened a separate Confirm decision step and the saved text persisted after reopening.

Reader or process impact. A reader could expect the first click to update the clinic’s permission and leave the flow before confirming.

Suggested next action. Keep the exact packet, current decision and confirmation action together at each step.

[Reviewed screenshot](assets/screenshots/short-guides/referral-consent-and-print-adult-withdraw-action-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/referral-consent-and-print-adult-withdraw-confirm-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-referral-sharing-decisions).

### F-239

**The clinician sees the same declined status after withdrawal and initial decline** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked clinician saw The client declined sharing after an initial decline and after withdrawal of earlier allowance. Both states made Issue consented packet unavailable. The unissued print page was still unavailable.

Reader or process impact. An authorized clinician coordinating the referral may be unsure whether the client never allowed the packet or changed an earlier decision.

Suggested next action. Review how the referral timeline can present the current permission and its ordering to the authorized clinician without increasing the scope of shared information.

[Reviewed screenshot](assets/screenshots/short-guides/referral-consent-and-print-psychologist-decline-status-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/referral-consent-and-print-psychologist-withdraw-status-2026-12-02.png) · [Evidence](personas/04-psychologist-and-psychometrician.md#checked-referral-consent-and-print).

### F-240

**A served couples chart can still require current signature verification** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. Earlier verified roster and served examples with an unverified session showed the same generic signing refusal that refers to care, attendance, addenda and signature. Five checked qualified role paths with verified sessions later signed exact served couples charts after both care relationships and the individual addenda were in place.

Reader or process impact. A clinician may re-enter attendance or text while the required next step is session verification.

Suggested next action. When the system can distinguish session verification, present the applicable requirement and keep the exact chart available after the clinician completes it.

[Reviewed screenshot](assets/screenshots/short-guides/signed-couples-charts-psychologist-signature-controls-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/signed-couples-charts-psychologist-signed-group-narrative-2026-12-02.png) · [Evidence](personas/04-psychologist-and-psychometrician.md#checked-couples-chart-signature-and-addenda).

### F-241

**The shared group narrative and each participant’s signed addendum have different views** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked author signed the shared narrative and individual addenda in the same revision. Each checked individual chart displayed its own addendum and omitted the shared narrative and the other participant’s text.

Reader or process impact. A learner following a general group-chart guide may search the individual history for shared notes or accidentally include the other participant’s details in their own addendum.

Suggested next action. Keep the intended participant and the scope of the addendum visible beside the individual-chart links, and teach the separate shared-chart entry.

[Reviewed screenshot](assets/screenshots/short-guides/signed-couples-charts-counselor-first-addendum-only-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/signed-couples-charts-counselor-second-addendum-only-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-couples-chart-signature-and-addenda).

### F-242

**Institutional profile save creates a snapshot for the selected visit** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The assigned counselor selected Save profile for this visit. Reloading the same appointment displayed the checked category below Last recorded for this visit. A separate coordinator session could not open the same protected profile.

Reader or process impact. A counselor may expect the save to update the whole client record, or ask a coordinator to check a snapshot the coordinator cannot open.

Suggested next action. Keep the visit scope beside the saved snapshot and describe the permitted handoff when someone without clinical access needs to confirm completion.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-profile-files-and-code-profile-save-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-profile-files-and-code-profile-retained-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-institutional-profile-intake-pdf-and-client-code).

### F-243

**The counselor must refresh the institutional intake attachment status** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked counselor saw the pending safety-check notice and no download action. After approval and Refresh file status, the counselor downloaded the exact PDF. After the client withdrew it, refreshing showed the withdrawal notice and the download action was absent.

Reader or process impact. A counselor who leaves the profile open may rely on the previously displayed status.

Suggested next action. Consider refreshing the visible state when the file changes, or show when the status was last checked beside Refresh file status.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-profile-files-and-code-refresh-file-status-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-profile-files-and-code-pdf-withdrawn-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-institutional-profile-intake-pdf-and-client-code).

### F-244

**Institutional intake has separate attachment and structured records** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The intake attachment says that the PDF is supporting material and structured intake and consent are recorded separately. The checked upload and exact download did not create a structured intake submission.

Reader or process impact. A visible PDF can be mistaken for completion of structured intake or consent.

Suggested next action. Keep each item’s status near the preparation handoff so counselors can tell which parts remain outstanding.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-profile-files-and-code-intake-separate-record-message-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-profile-files-and-code-download-intake-pdf-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-institutional-profile-intake-pdf-and-client-code).

### F-245

**The coach is offered certificate issuance that the application refuses** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. For the exact served coaching appointment, the verified coach reopened an unsigned draft and saw Sign and issue certificate. The attempt displayed The current certificate review or signing scope is unavailable. The same draft remained unsigned after reload. A separately checked verified counselor issued an exact certificate and could request permission for its verification.

Reader or process impact. The coach can complete the review and signing inputs before learning the action is unavailable. The message gives no actionable reason.

Suggested next action. Align the visible issue control with the applicable role and practice rules. If an action remains unavailable, show the applicable reason and any permitted next step while retaining the saved draft.

[Reviewed screenshot](assets/screenshots/short-guides/counselor-coach-certificate-outcomes-coach-sign-certificate-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/counselor-coach-certificate-outcomes-coach-issuance-refusal-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-counselor-and-coach-certificate-outcomes).

### F-246

**Certificate permission field labels are difficult to separate from values** · Observed workflow and capture gap · Verified in GCP QA. Suggested priority Low.

Observed. In both issuer walkthroughs, the intended recipient label sat directly beside the entered value in the captured form. The first screenshots also showed only part of the longer synthetic values. Fresh GCP captures used shorter examples and show the full label and example value for both roles.

Reader or process impact. The screenshots can make the field label and the entered value look like a single string. An issuer may have difficulty reviewing longer recipient or purpose text before requesting permission.

Suggested next action. Use a clear visual gap between the field label and entered value. Check longer text and focus changes at the supported desktop and mobile widths.

[Reviewed recipient field](assets/screenshots/short-guides/counselor-coach-certificate-outcomes-counselor-request-recipient-field-2026-12-02.png) · [Reviewed purpose field](assets/screenshots/short-guides/counselor-coach-certificate-outcomes-ihc-professional-request-purpose-field-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-counselor-and-coach-certificate-outcomes).

### F-247

**Controlled record access gives different levels of guidance by scope** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked psychiatrist could read the workspace and saw a precise current brand authorization notice before recording was enabled. The exact assigned neurologist and lifestyle medicine accounts saw Controlled prescription access could not be verified with no new recording action.

Reader or process impact. An assigned specialty clinician may be unable to tell whether to verify their assignment, ask about brand authorization or open a different workspace.

Suggested next action. When safe, explain the applicable next step without disclosing access to a protected client record.

[Reviewed screenshot](assets/screenshots/short-guides/controlled-prescription-authority-psychiatrist-current-authority-required-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/controlled-prescription-authority-neurologist-controlled-access-unavailable-2026-12-02.png) · [Evidence](personas/03-psychiatrist-and-prescriber.md#checked-controlled-prescription-authority-and-external-records).

### F-248

**Pausing recording authority leaves the exact external record in history** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. A verified administrator paused the checked clinician’s current brand authorization. The clinician still saw the previously recorded external form in history and the new recording action was absent after reload.

Reader or process impact. A staff member may assume that pausing future recording also removes existing evidence. An administrator may need to explain what remains visible in clinical history.

Suggested next action. Keep the saved policy revision and its effect on future recording visible in each workspace.

[Reviewed screenshot](assets/screenshots/short-guides/controlled-prescription-authority-company-administrator-controlled-paused-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/controlled-prescription-authority-psychiatrist-controlled-history-kept-after-pause-2026-12-02.png) · [Evidence](personas/03-psychiatrist-and-prescriber.md#checked-controlled-prescription-authority-and-external-records).

### F-249

**Controlled authorization saves with a generic acknowledgement** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. After the checked administrator saved the ordinary issuer policy, its form showed Paused · revision 2. Saving the selected clinician’s controlled authorization showed Prescription authority recorded and reloaded the unchecked enable box. The revised controlled authority version was confirmed in the QA record.

Reader or process impact. The administrator gets less visible confirmation about the specific controlled authority revision and state after a consequential change.

Suggested next action. Show the selected clinician’s saved authority status and revision near the controlled authorization action.

[Reviewed screenshot](assets/screenshots/short-guides/controlled-prescription-authority-company-administrator-ordinary-paused-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/controlled-prescription-authority-company-administrator-controlled-paused-2026-12-02.png) · [Evidence](personas/03-psychiatrist-and-prescriber.md#checked-controlled-prescription-authority-and-external-records).

### F-250

**The controlled authority screenshot initially omitted the selected checkbox** · Capture gap · Corrected in GCP QA. Suggested priority Low.

Observed. The checked form places the enable checkbox apart from its label. The initial focus crop kept the label and omitted the selected checkbox. The revised picture includes the selected control and label, with a separate image for the unselected state.

Reader or process impact. An administrator needs the checkbox and its label together to distinguish the two authority states in a visual guide.

Suggested next action. Capture both parts of the control together when refreshing the guide.

[Selected checkbox](assets/screenshots/short-guides/controlled-prescription-authority-company-administrator-controlled-enabled-2026-12-02.png) · [Unselected checkbox](assets/screenshots/short-guides/controlled-prescription-authority-company-administrator-controlled-toggle-paused-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-controlled-prescription-authority-and-external-records).

### F-251

**The appointment tracking button changes with the action** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The source-derived coverage listed a generic Save in Session notes. Six checked role paths opened Safety follow-up for this client and recorded the concern with Save record disclosure or professional concern. That action wrote to the appointment’s clinical tracking history.

Reader or process impact. A reader following a generic Save instruction can choose the session note draft action or miss the separate tracking workspace.

Suggested next action. Name the tracking action in the guide and use a shorter, specific button label in the product if the current text causes confusion.

[Reviewed screenshot](assets/screenshots/short-guides/appointment-safety-tracking-coach-tracking-entry-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/appointment-safety-tracking-coach-record-concern-action-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-appointment-safety-tracking).

### F-252

**The appointment tracking confirmation omits the notification status** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. All six checked roles saw Clinical tracking saved for this appointment. The workspace explained that it is for tracking only and sends no automatic alert or handoff. The checked saves created no notification job.

Reader or process impact. A reader who sees only the save confirmation may assume that the concern was communicated.

Suggested next action. Consider showing the no-notification status beside the appointment confirmation, consistent with the separate client-history tracking confirmation.

[Reviewed screenshot](assets/screenshots/short-guides/appointment-safety-tracking-psychiatrist-tracking-only-copy-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/appointment-safety-tracking-psychiatrist-tracking-saved-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-appointment-safety-tracking).

### F-253

**A generic Clinical history action implies prescription review for roles without that capability** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The source-derived coverage listed Record clinical review under five professional roles. The checked exact accounts with current care opened Clinical history, where Document signatures and issuance explained that prescriptions require a psychiatrist. The prepared structured prescription offered no review recording action to these accounts.

Reader or process impact. A reader may treat the generic action label as permission to review a prescription, or search a separate clinical workflow for the same wording.

Suggested next action. Label the action as structured prescription review in training and keep the authorized psychiatrist handoff close to the applicable prescription workflow.

[Reviewed screenshot](assets/screenshots/short-guides/appointment-safety-tracking-counselor-document-signatures-heading-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/appointment-safety-tracking-counselor-psychiatrist-requirement-2026-12-02.png) · [Evidence](manuals/03-clinical-workflows-and-prescribing.md#checked-appointment-safety-tracking).

### F-254

**A voucher can be applied before the portal gets its confirmation** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. GCP simulated an interrupted reply after the checked voucher was applied. The portal displayed We could not confirm the result. Reopening the account showed the exact applied benefit and its dates.

Reader or process impact. A reader can make a second submission while unsure whether the previous attempt succeeded.

Suggested next action. Keep the pending confirmation guidance and the recovered applied state easy to find from the same clinic account.

[Reviewed screenshot](assets/screenshots/short-guides/client-portal-benefit-access-adult-client-voucher-interrupted-receipt-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/client-portal-benefit-access-adult-client-voucher-applied-after-reload-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-sponsor-benefits-and-guardian-portal-access).

### F-255

**Work email verification and a sponsored benefit claim have separate outcomes** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked adult verified the work email and initially saw no eligible benefit for that proof. After the roster changed, Claim sponsored benefit became available. The exact claim persisted after reload. A later roster change closed the benefit to new bookings.

Reader or process impact. A verified work email can be mistaken for an active benefit or permission to make a new booking.

Suggested next action. Keep verification, current eligibility, claim and booking availability visibly distinct throughout the sponsor handoff.

[Reviewed screenshot](assets/screenshots/short-guides/client-portal-benefit-access-adult-client-no-eligible-benefit-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/client-portal-benefit-access-adult-client-claimed-after-reload-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-sponsor-benefits-and-guardian-portal-access).

### F-256

**A verified guardian case still needs a linked portal for the checked actions** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. In the checked staff-verified guardian case, the separate signed-in portal remained unlinked. The household-specific consent and preparation actions and the sponsor voucher were absent. Weekly lifestyle and encrypted record pages showed the unavailable message.

Reader or process impact. A guardian may think staff review has already connected the portal to the child’s records.

Suggested next action. Explain the authorized guardian handoff when staff review is complete and a portal action is still unavailable.

[Reviewed screenshot](assets/screenshots/short-guides/client-portal-benefit-access-guardian-unlinked-portal-guidance-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/client-portal-benefit-access-guardian-adult-only-profile-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-sponsor-benefits-and-guardian-portal-access).

### F-257

**A saved weekly lifestyle check-in becomes a history entry for that week** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. After saving a check-in, the checked adult reloaded the current shared plan. The exact weekly result appeared under Recorded check-ins and the same-week save action was absent.

Reader or process impact. A reader returning to the plan may think a missing save button means the plan became unavailable.

Suggested next action. Keep the already-recorded week visible alongside the plan’s current week or make the orientation to Recorded check-ins clearer.

[Reviewed screenshot](assets/screenshots/short-guides/client-portal-benefit-access-adult-client-checkin-saved-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/client-portal-benefit-access-adult-client-confirmed-weekly-result-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-sponsor-benefits-and-guardian-portal-access).

### F-258

**The signed-out referrals operations entry opens staff sign-in** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. Opening the checked referrals operations address while signed out redirected to Staff sign-in. The raw inventory had described the route as a visitor referrals entry.

Reader or process impact. A visitor following the operations label may arrive at a staff-only sign-in screen without a public referral path.

Suggested next action. Keep public referral and contact instructions separate from staff operations links. Use the staff audience in the route’s training label.

[Reviewed screenshot](assets/screenshots/short-guides/client-portal-benefit-access-visitor-referrals-visitor-boundary-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/client-portal-benefit-access-visitor-root-link-requirement-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-sponsor-benefits-and-guardian-portal-access).

### F-259

**The brand directory can appear in both a draft preview and a published page** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The administrator preview showed the draft heading and a directory. The signed-out visitor saw the last published heading and opened the intended published brand through its directory link.

Reader or process impact. An administrator may use a preview screenshot to confirm what visitors currently see.

Suggested next action. Keep the draft preview status visible when checking directory changes and verify the published page separately.

[Reviewed screenshot](assets/screenshots/short-guides/client-portal-benefit-access-company-administrator-draft-preview-notice-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/client-portal-benefit-access-visitor-public-headline-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-sponsor-benefits-and-guardian-portal-access).

### F-260

**The signed-out home page and public brand directory use separate entries** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked signed-out home page forwarded to the clinic client-access screen. A separate published company page displayed Explore our brands and opened the selected published brand.

Reader or process impact. A visitor expecting the brand chooser from the main home entry may miss the published company directory.

Suggested next action. Use the matching entry point in visitor and onboarding materials for the clinic configuration.

[Reviewed screenshot](assets/screenshots/short-guides/client-portal-benefit-access-visitor-root-client-access-heading-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/client-portal-benefit-access-visitor-public-brand-directory-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-sponsor-benefits-and-guardian-portal-access).

### F-261

**The voucher receipt needed a second screenshot after reload** · Capture finding · Verified in GCP QA. Suggested priority Low.

Observed. One post-reload capture showed Your appointments while the checked page text confirmed the voucher. A separate synthetic replay captured the same applied receipt in the image.

Reader or process impact. A screenshot of the neighboring panel would send the reader looking for the voucher result in the wrong place.

Suggested next action. When capturing a message after reload, compare the screenshot pixels with the expected visible label before using the image as proof.

[Reviewed screenshot](assets/screenshots/short-guides/client-portal-benefit-access-adult-client-voucher-interrupted-receipt-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/client-portal-benefit-access-adult-client-voucher-applied-after-reload-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-sponsor-benefits-and-guardian-portal-access).

### F-262

**The same Sign and save label records opposite issuer decisions** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. In the checked Self-pay plans brand, separate review forms recorded approval and then disabled it. Both had Sign and save. The persisted revision and approval text identified each result.

Reader or process impact. An administrator using a generic save instruction can miss which issuer decision is currently selected.

Suggested next action. Show the named decision and its specific revision on the final confirmation and readback.

[Reviewed screenshot](assets/screenshots/short-guides/signed-clinical-administration-company-administrator-issuer-approve-retained-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/signed-clinical-administration-company-administrator-issuer-disable-retained-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-issuer-and-clinical-administration).

### F-263

**The encoding revocation reason lives above the current-designations list** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked Revoke encoding support button was visible after reload and disabled until a reason was entered in the form above the list. Saving and reopening then exposed Restore encoding support.

Reader or process impact. An administrator can reach the right account row and have no clear cue about where to supply the reason.

Suggested next action. Put a reason field beside the selected designation or link the disabled action to the shared field.

[Reviewed screenshot](assets/screenshots/short-guides/signed-clinical-administration-company-administrator-designation-grant-readback-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/signed-clinical-administration-company-administrator-designation-revoke-readback-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-issuer-and-clinical-administration).

### F-264

**A reviewer designation and access to the individual client are separate** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked administrator saved the new reviewer designation and then revoked it. Reload showed each exact version. The workspace states that review and closure also require existing access to the client.

Reader or process impact. A nominated professional can still need the clinic’s separate client-access handoff before working on an individual case.

Suggested next action. Keep the separate client-access requirement visible at reviewer handoff.

[Reviewed screenshot](assets/screenshots/short-guides/signed-clinical-administration-company-administrator-reviewer-client-scope-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/signed-clinical-administration-company-administrator-reviewer-designate-retained-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-issuer-and-clinical-administration).

### F-265

**Plain-text and structured prescription drafts reopen through different controls** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked coordinator reopened an unsigned text draft. The structured draft reopened through Open structured draft and did not expose the plain-text edit control for that record.

Reader or process impact. A coordinator can look for the same edit action on both records and miss the saved structured draft.

Suggested next action. Give each row an explicit draft type beside its edit or open action and preserve the unsigned status.

[Reviewed screenshot](assets/screenshots/short-guides/signed-clinical-administration-coordinator-coordinator-simple-readback-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/signed-clinical-administration-coordinator-coordinator-structured-readback-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-unsigned-prescription-drafts).

### F-266

**Publishing brand setup leaves client access disabled** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. All five checked templates created the brand only after Publish brand setup. The resulting setup kept client self-service disabled, and the default care pathway was a separate draft.

Reader or process impact. An administrator can read Brand setup published as confirmation that clients can already book or that the draft pathway is live.

Suggested next action. Show client access status and the separate pathway draft status beside the publication result. Keep the next setup links available.

[Reviewed screenshot](assets/screenshots/short-guides/administrator-publication-and-booking-previews-direct-selfpay-published-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/administrator-publication-and-booking-previews-direct-selfpay-access-handoff-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-brand-publication-configuration-and-previews).

### F-267

**The administrator booking diagnostic sends a minor to a different staff workspace** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked administrator saw the staff-assisted guardian requirement and the link pointed to the same brand’s guardian enrollment path. Eight diagnostic conditions were shown. No appointment was reserved.

Reader or process impact. An administrator can expect to resolve the age finding inside configuration or assume a date entered in the form is held.

Suggested next action. Make the destination and brand clear on the guardian handoff and keep the read-only status visible at the results.

[Reviewed screenshot](assets/screenshots/short-guides/administrator-publication-and-booking-previews-diagnostic-minor-result-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/administrator-publication-and-booking-previews-diagnostic-next-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-brand-publication-configuration-and-previews).

### F-268

**Completion correction authority is recorded separately from clinical reviewer designation** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked administrator saved completion correction designation version 1 in its own workspace. The clinical follow-up reviewer had a distinct workspace and revision history.

Reader or process impact. Staff may rely on a generic reviewer designation for two separately recorded responsibilities.

Suggested next action. Use the full responsibility label in administrative navigation and handoff materials.

[Reviewed screenshot](assets/screenshots/short-guides/administrator-publication-and-booking-previews-approver-heading-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/administrator-publication-and-booking-previews-approver-retained-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-brand-publication-configuration-and-previews).

### F-269

**Contract service mapping and volume draft previews have separate save actions** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked service mapping preview showed the proposed mapping rate and version. The volume preview showed Review draft only and a separate Save volume pricing draft action.

Reader or process impact. An administrator may expect a volume draft to set the active service contract rate or apply to current bookings.

Suggested next action. Name the record affected by each preview and show whether a later save activates pricing.

[Reviewed screenshot](assets/screenshots/short-guides/administrator-publication-and-booking-previews-hmo-service-review-result-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/administrator-publication-and-booking-previews-hmo-volume-draft-scope-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-brand-publication-configuration-and-previews).

### F-270

**Learning Hub publication and signed-out visibility are separate checks** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked public article and entitled-only article both appeared in the publisher’s list. Only the public article was visible in the signed-out learning library.

Reader or process impact. A designer may use the publisher’s list as proof that all readers can open the published content.

Suggested next action. Keep the audience label in the publisher list and verify the matching reader experience during handoff.

[Reviewed screenshot](assets/screenshots/short-guides/administrator-publication-and-booking-previews-learning-public-retained-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/administrator-publication-and-booking-previews-learning-entitled-only-retained-2026-12-02.png) · [Signed-out reader screenshot](assets/screenshots/short-guides/administrator-publication-and-booking-previews-learning-public-visitor-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-brand-publication-configuration-and-previews).

### F-271

**Direct appointment links show different messages for the same unlinked guardian account** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked intake link displayed Appointment intake before the form access notice. The same child appointment’s preparation link displayed This page isn’t available. Neither showed the child record or its task controls.

Reader or process impact. A guardian may read the intake heading as permission to fill out the form or read the preparation result as a broken link.

Suggested next action. Show a consistent guardian handoff when the account is unlinked and distinguish the clinic’s staff-assisted path from a reload.

[Reviewed screenshot](assets/screenshots/short-guides/recipient-and-coordinator-workspace-scope-guardian-unlinked-appointment-intake-status-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/recipient-and-coordinator-workspace-scope-guardian-unlinked-appointment-preparation-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-direct-appointment-access-for-an-unlinked-guardian).

### F-272

**Administrator-only payment workspaces look like broken links to the coordinator** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked coordinator saw This page isn’t available for membership payments, prepaid beneficiaries and prepaid refunds. The same checked client and purchase were available to the administrator.

Reader or process impact. A coordinator can retry a valid page address without knowing which internal handoff applies.

Suggested next action. Make the authorized cross-role handoff clear from the coordinator’s entry points while keeping private financial details scoped.

[Reviewed screenshot](assets/screenshots/short-guides/recipient-and-coordinator-workspace-scope-coordinator-membership-unavailable-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/recipient-and-coordinator-workspace-scope-coordinator-refund-guidance-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-private-payment-and-care-workspace-access).

### F-273

**Team invitation acceptance leaves a separate access review and grant** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked recipient reviewed the intended role and accepted the team invitation. The signed-in account still had no staff workspace grant.

Reader or process impact. A recipient may read the acceptance as final workspace activation and retry the invitation when a role remains absent.

Suggested next action. Show the pending access review and the next organization contact after invitation intent is recorded.

[Reviewed screenshot](assets/screenshots/short-guides/recipient-and-coordinator-workspace-scope-invited-staff-intended-role-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/recipient-and-coordinator-workspace-scope-invited-staff-acceptance-saved-2026-12-02.png) · [Evidence](personas/63-invited-staff-password-entry.md#checked-clinic-team-invitation-intent).

### F-274

**Saving institutional intake preparation leaves booking and clinical intake separate** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked linked adult accepted the current consent and saved intake preparation for the selected service. The exact answers returned after reload. The save created no appointment hold or clinical intake submission.

Reader or process impact. A client can mistake the saved preparation message for a reservation or a submitted clinical form.

Suggested next action. Explain the next booking step beside the preparation confirmation and label readiness separately from reservation status.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-specialty-and-statutory-workflows-adult-client-prepare-heading-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-specialty-and-statutory-workflows-adult-client-preparation-saved-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-institutional-intake-preparation-before-booking).

### F-275

**Specialty report results can withhold paired measurements or ratings** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked dietitian and acupuncturist ran their separate authorized brand reports. The selected closed month showed Withheld for privacy in the weight report and across the three acupuncture rating categories.

Reader or process impact. A reader may interpret the withheld month as a zero result or use it as a clinic performance conclusion.

Suggested next action. Keep the privacy status visible in each result and make clear how withheld results should be summarized.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-specialty-and-statutory-workflows-dietitian-nutrition-report-withheld-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-specialty-and-statutory-workflows-acupuncturist-acupuncture-report-withheld-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-specialty-reports-and-nutrition-rule-scope).

### F-276

**Visit-specific nutrition context and rule release authority use separate workflows** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked dietitian signed a context revision in the assigned Nutrition chart. The rule reviewer showed no eligible brands for that dietitian. The administrator saved the rule draft, and the psychiatrist signed its release and retirement separately.

Reader or process impact. A professional can look for the versioned rule editor from the visit context or confuse its signature with the rule release.

Suggested next action. Keep the visit signature, administrator preparation and reviewer release responsibilities visible at each handoff.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-specialty-and-statutory-workflows-dietitian-dietitian-context-saved-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-specialty-and-statutory-workflows-dietitian-dietitian-rule-unavailable-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-specialty-reports-and-nutrition-rule-scope).

### F-277

**Reversing a payment flags the original statutory sale for finance review** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked issued invoice remained visible after the payment reversal. The signed branch register showed Needs review for the same invoice.

Reader or process impact. An administrator can expect the statutory evidence to clear automatically after reversing the original payment.

Suggested next action. Keep the original invoice and the action needed for finance review together in the evidence workflow.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-specialty-and-statutory-workflows-company-administrator-sale-reversal-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-specialty-and-statutory-workflows-company-administrator-sale-register-review-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-statutory-sale-and-nutrition-rule-handoffs).

### F-278

**Rule publication and retirement needed screenshots of the reopened release** · Capture finding · Verified in GCP QA. Suggested priority Low.

Observed. The first capture recorded the temporary status text in the page audit while the image itself was blank. Reopening the exact rule showed its stable published or retired release and draft version.

Reader or process impact. A blank image leaves readers without evidence of which rule revision was published or retired.

Suggested next action. Use the reopened release state in training images and compare the captured text with the exact saved result.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-specialty-and-statutory-workflows-psychiatrist-psychiatrist-rule-published-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-specialty-and-statutory-workflows-psychiatrist-psychiatrist-rule-retired-2026-12-02.png) · [Evidence](personas/03-psychiatrist-and-prescriber.md#checked-nutrition-rule-retirement).

### F-279

**Credential review reminds the administrator without changing appointment validity** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The qualification preview showed a UTC review due date and no validity limit. Leaving the preview before saving left the reminder absent and the qualification verified.

Reader or process impact. Administrators can confuse the reminder with the date that governs whether an appointment can end within the credential validity interval.

Suggested next action. Keep the UTC labels and reminder-only wording visible in the form, preview and saved history.

[Reviewed screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-company-administrator-credential-review-dates-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-company-administrator-credential-separate-save-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-administration-previews-and-setup).

### F-280

**Pending responder MFA preparation leaves clinical roster activation separate** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked professional retained prepared setup version 1 after reload and had no active responder roster entry.

Reader or process impact. A saved pending version can be mistaken for completed MFA enrollment or active responsibility for alerts.

Suggested next action. Show the next owner and action next to the pending version when reviewing responder readiness.

[Reviewed screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-company-administrator-risk-scope-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-company-administrator-risk-prepared-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-administration-previews-and-setup).

### F-281

**Integration status and workspace mapping review use separate screens** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. Integration status showed Check current status and linked to Connected workspace access. The mapping editor previewed the exact Clinic assignment and Accounting destination, with a separate Save mapping action.

Reader or process impact. A generic instruction to review an integration can lead an administrator to check the wrong workspace or assume a preview has granted access.

Suggested next action. Name the event status and access mapping actions separately in administration navigation and operating guides.

[Reviewed screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-company-administrator-status-lookup-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-company-administrator-mapping-confirmation-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-administration-previews-and-setup).

### F-282

**Brand service examples and approved booking use distinct pages** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The brand preview showed example support options, approved service catalogue guidance and a separate Client sign-in link. Its banner said client booking was disconnected.

Reader or process impact. Preview links shared out of context can make prospective clients expect that the example options are bookable.

Suggested next action. Preserve the visible preview banner and make the approved catalogue or next contact step easy to identify when the page is shared.

[Reviewed screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-company-administrator-portal-preview-flag-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-company-administrator-portal-preview-catalogue-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-administration-previews-and-setup).

### F-283

**Anonymous event check-in and optional feedback are separate** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The same synthetic browser received a successful first check-in and the same confirmation after a repeat. The public page used the public event title and offered feedback separately.

Reader or process impact. Attendees can repeat check-in after a reload or think that submitting feedback is needed to complete attendance.

Suggested next action. Keep the attendance confirmation visible and label feedback as optional, especially after a retry.

[Reviewed screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-event-attendee-attendee-retained-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-event-attendee-attendee-optional-feedback-2026-12-02.png) · [Evidence](personas/65-event-attendee-check-in.md#checked-anonymous-event-check-in).

### F-284

**Verified specialty alone did not open the general assessment score change report** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. A neurologist, dietitian, acupuncturist and lifestyle medicine physician each held current same-brand professional access and their own verified specialty. The direct report entry showed the unavailable page with no Run report control or result.

Reader or process impact. The generic unavailable message can be read as a broken link while the user needs clarity about authorized report scope.

Suggested next action. Confirm the intended eligibility for each specialty, then keep links and handoff guidance consistent with the approved reporting roles.

[Reviewed screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-dietitian-dietitian-guidance-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-lifestyle-medicine-physician-lifestyle-medicine-physician-unavailable-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-specialty-access-to-assessment-score-changes).

### F-285

**Evaluation report visibility follows feedback and release** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked linked adult initially saw no evaluation reports. The exact report appeared after the signed case’s feedback and release were recorded. The printable view omitted the toolbar.

Reader or process impact. Clients can expect a report immediately after assessment or signature even when it is still awaiting authorized release.

Suggested next action. Keep the report list’s empty state aligned with the approved explanation of feedback and release.

[Reviewed screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-adult-client-adult-before-release-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/admin-and-specialty-entry-workflows-adult-client-adult-open-report-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-released-evaluation-reports).

### F-286

**The sponsor directory opens a specific published period and keeps small groups protected** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked sponsor opened the granted program and its published month from Sponsor reports. The report and CSV both withheld the small department cell while the allowed larger aggregate was available.

Reader or process impact. A reader may treat the small group entry as a count or expect unapproved periods or programs to appear.

Suggested next action. Keep the month, program, and confidentiality labels visible in both the screen and export.

[Reviewed screenshot](assets/screenshots/short-guides/sponsor-and-clinic-access-workflows-sponsor-viewer-directory-period-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/sponsor-and-clinic-access-workflows-sponsor-viewer-report-small-cell-2026-12-02.png) · [Evidence](personas/66-sponsor-report-viewer.md#checked-published-sponsor-reports).

### F-287

**The Clinic return keeps brand scope even when mappings are unavailable** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The same existing scoped Clinic return opened the picker with the company administrator and front desk coordinator roles checked separately. Both role states showed no connected workspaces. No destination ticket was issued by the return.

Reader or process impact. Users can interpret the picker’s empty result as a failed return or assume the return link grants Accounting or CRM access.

Suggested next action. Explain current mapping availability next to the return result and make the approved owner for mapping review discoverable.

[Reviewed screenshot](assets/screenshots/short-guides/sponsor-and-clinic-access-workflows-coordinator-coordinator-return-heading-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/sponsor-and-clinic-access-workflows-coordinator-coordinator-return-no-mappings-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-scoped-return-from-connected-workspaces).

### F-288

**Completing a specialty chart did not unlock the standard certificate author workspace** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. For the assigned neurologist, dietitian and acupuncturist, the checked specialty consultation remained served after reload. The standard notes page was unavailable and the certificate author read returned no workspace for each specialty-only account.

Reader or process impact. A professional can expect completion to reveal the steps for requesting permission and sharing a verification link.

Suggested next action. Confirm the certificate path for each specialty and publish an explicit issuer handoff wherever a served specialty chart and certificate workflows are separate.

[Reviewed screenshot](assets/screenshots/short-guides/sponsor-and-clinic-access-workflows-neurologist-assigned-served-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/sponsor-and-clinic-access-workflows-neurologist-notes-unavailable-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-certificate-verification-availability).

### F-289

**Saved brand client contact does not supply verified mobile or portal access** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked coordinator added a synthetic client in the selected brand. The application recorded the mobile number as unverified and created no portal link.

Reader or process impact. An operator may assume that saving a client enables portal access or confirms the phone number.

Suggested next action. Keep the current verification status and portal-link step visible where the new client appears.

[Reviewed screenshot](assets/screenshots/short-guides/staff-booking-and-delivery-workflows-coordinator-save-client-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/staff-booking-and-delivery-workflows-coordinator-client-saved-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-client-and-participant-saves).

### F-290

**The appointment format controls how many participants can be saved** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked group format rejected two participants. The couples option saved the exact two reservations and restored them after reload.

Reader or process impact. A coordinator can select a group type and hit a participant-count error late in the workflow.

Suggested next action. Show the required participant count beside each format and compare it with the selection before saving.

[Reviewed screenshot](assets/screenshots/short-guides/staff-booking-and-delivery-workflows-coordinator-group-count-validation-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/staff-booking-and-delivery-workflows-coordinator-group-saved-2026-12-02.png) · [Evidence](personas/02-front-desk-coordinator.md#checked-client-and-participant-saves).

### F-291

**Institutional assessment history is available separately from approval and portability** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked institutional counselor reopened their assigned reviewed result and clinical history link. The unrelated draft review and portability controls were unavailable. This result had no recorded release.

Reader or process impact. A counselor can assume that owning a clinical review includes approving an instrument draft or revoking a released result.

Suggested next action. Explain which role owns draft approval, clinical review and portability in the institutional workflow. Verify the separate already-released revocation case.

[Reviewed screenshot](assets/screenshots/short-guides/staff-booking-and-delivery-workflows-ihc-professional-counselor-assigned-result-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/staff-booking-and-delivery-workflows-ihc-professional-counselor-draft-review-unavailable-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-institutional-assessment-review-scope).

### F-292

**HMO pricing visibility follows the current Accounting grant** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The checked finance-only account saw the approved Accounting book mapping and draft. After the grant was removed, the pricing draft disappeared and the same journal read was denied.

Reader or process impact. An operator can expect a bookmarked pricing preview to retain access after a mapping changes.

Suggested next action. Show the current Accounting scope in the pricing help and explain how a reviewer can check their grant.

[Reviewed screenshot](assets/screenshots/short-guides/staff-booking-and-delivery-workflows-finance-officer-exact-book-mapping-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/staff-booking-and-delivery-workflows-finance-officer-pricing-grant-unavailable-2026-12-02.png) · [Evidence](personas/08-hmo-billing-and-finance-officer.md#checked-accounting-book-scope-for-hmo-pricing).

### F-293

**Signing a prepaid fee retry queues it before any new delivery attempt** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The administrator signed the exact stopped synthetic fee attempt. The reopened fee showed Waiting for delivery, and the checked fixture had no new delivery lease.

Reader or process impact. A signed review can be mistaken for confirmation that Accounting received the fee.

Suggested next action. Keep the queue state and Accounting acknowledgement visible as separate results.

[Reviewed screenshot](assets/screenshots/short-guides/staff-booking-and-delivery-workflows-company-administrator-prepaid-retry-signed-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/staff-booking-and-delivery-workflows-company-administrator-prepaid-queued-2026-12-02.png) · [Evidence](personas/01-company-and-branch-administrator.md#checked-prepaid-professional-fee-delivery-retry).

### F-294

**Issued referral print access stayed with the author in the checked specialty handoffs** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The assigned author opened the exact issued packet after client consent. The verified same-brand neurologist, dietitian, acupuncturist and lifestyle medicine physician each saw the generic unavailable page when using that packet link.

Reader or process impact. A referring professional can send the author-only print link as a handoff while the intended clinician has no usable copy.

Suggested next action. Label the author print route at the sharing decision and point recipients to the approved consented handoff.

[Reviewed screenshot](assets/screenshots/short-guides/staff-booking-and-delivery-workflows-neurologist-neurologist-packet-guidance-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/staff-booking-and-delivery-workflows-lifestyle-medicine-physician-lifestyle-medicine-physician-packet-unavailable-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-referral-packet-access).

### F-295

**A released assessment remains under its designated reviewer** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The assigned psychologist released the assessment. Four separately verified, same-brand specialties each saw an empty review list and no revocation control for that result.

Reader or process impact. A clinician may assume that shared brand access includes managing the portability release for another reviewer’s assessment.

Suggested next action. Show the designated review handoff when an assessment needs a release change. Give staff a clear place to confirm who can act.

[Reviewed screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-neurologist-neurologist-responses-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-lifestyle-medicine-physician-lifestyle-medicine-physician-drafts-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-assessment-and-certificate-access).

### F-296

**A staff-reviewed guardian case and child appointment form access are separate** · Observed workflow · Verified in GCP QA. Suggested priority High.

Observed. Staff verified guardian authority and linked the case to the child. The signed-in guardian still received a form-access message and could neither decline nor submit the child’s intake. Preparation showed the unavailable page. The public service chooser showed no child record.

Reader or process impact. A parent who receives an adult self-service link may repeatedly reload the page or use the public chooser while the clinic expects assisted intake.

Suggested next action. Use a clinic-assisted instruction and verified contact route in the guardian appointment handoff. Explain separately how staff records an intake decline, submission or preparation.

[Reviewed screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-guardian-unlinked-appointment-intake-status-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-guardian-unlinked-appointment-preparation-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-guardian-appointment-and-verification-handoffs).

### F-297

**Certificate link status answers whether issuance can be verified** · Observed workflow · Verified in GCP QA. Suggested priority Low.

Observed. The signed-out recipient saw Valid issuance for the issued link and Verification permission was revoked after the client withdrew permission. The public page instructed the recipient to contact the clinic about the contents of a copy.

Reader or process impact. A guardian may mistake a working verification link for access to the child’s records or assume it confirms all the details of a separate copy.

Suggested next action. Keep the issuance-only explanation beside the status and distinguish it from the assisted guardian records workflow.

[Reviewed screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-guardian-public-valid-issuance-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-guardian-public-revoked-2026-12-02.png) · [Evidence](personas/09-client-patient-and-guardian.md#checked-guardian-appointment-and-verification-handoffs).

### F-298

**A zero triage count reflects the current signed designation** · Observed workflow · Verified in GCP QA. Suggested priority High.

Observed. The same-brand coordinator used native MFA and an approved designation. Their worklist showed zero records after reload without creating an alert.

Reader or process impact. A responder may interpret an empty result as a clinic-wide absence of alerts.

Suggested next action. Display the relevant scope and help the coordinator distinguish an empty designated worklist from a missing designation or a sign-in problem.

[Reviewed screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-risk-coordinator-triage-empty-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-risk-coordinator-triage-zero-2026-12-02.png) · [Evidence](personas/07-case-manager-and-safety-responder.md#checked-risk-triage-designation).

### F-299

**Encounter access can stop the lifestyle medicine certificate flow before signing** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The exact scheduled encounter had no confirmed served completion. The checked lifestyle medicine physician saw an encounter-access message. General notes and certificate workspace access were unavailable.

Reader or process impact. A physician may go straight to the certificate path and be unable to tell whether the selected encounter is eligible, recorded as served, or within their access scope.

Suggested next action. Explain the encounter and author prerequisites in the certificate handoff and verify a separately eligible served-case workflow if Product expects this specialty to author links.

[Reviewed screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-lifestyle-medicine-physician-lifestyle-medicine-physician-encounter-unavailable-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-lifestyle-medicine-physician-lifestyle-medicine-physician-notes-unavailable-2026-12-02.png) · [Evidence](personas/06-specialty-clinicians-neuro-rnd-cma.md#checked-assessment-and-certificate-access).

### F-300

**Institutional invitation acceptance starts brand access before clinical readiness** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked invited counselor completed native password sign-in and MFA and activated only the pre-approved institutional brand. The planned Counselor type remained distinct from qualification, scheduling and signing checks. External provider sign-in and email delivery were outside this evidence.

Reader or process impact. A user can see workspace activation and mistake it for completed clinical onboarding, or assume the invitation and sign-in email can be different.

Suggested next action. Keep the invited-account prompt and the remaining clinical readiness actions visible before and after acceptance. Verify the actual email and third-party sign-in routes separately when required.

[Reviewed screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-ihc-professional-activated-message-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-ihc-professional-planned-institutional-counselor-type-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-institutional-acceptance-and-clinical-handoffs).

### F-301

**The checked crisis helpline desk opened under company administrator access** · Observed workflow · Verified in GCP QA. Suggested priority High.

Observed. The verified company administrator opened the desk. The separately authenticated brand coordinator and ordinary professional each received the unavailable page. No helpline session was created.

Reader or process impact. A person called a responder may be assigned a general staff role and have no clear way to distinguish missing desk access from a bad link.

Suggested next action. Confirm the intended responder provision and pilot availability with the helpline owner. Give authorized users a role-specific return path that preserves the desk’s privacy.

[Reviewed screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-helpline-responder-coordinator-desk-unavailable-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-helpline-responder-admin-desk-heading-2026-12-02.png) · [Evidence](personas/07-case-manager-and-safety-responder.md#checked-helpline-desk-access).

### F-302

**The institutional result remained under the designated psychologist after release** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. A designated psychologist released the synthetic result in the institution. The separate verified institutional counselor did not see that result or its revocation control after reload.

Reader or process impact. An institutional counselor who can review assigned results may not know who handles portability for a result owned by another reviewer.

Suggested next action. Clarify which assigned reviewer can change a release and show the counselor an approved handoff for mismatched assignments.

[Reviewed screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-ihc-professional-counselor-entry-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-ihc-professional-counselor-responses-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-institutional-acceptance-and-clinical-handoffs).

### F-303

**The confirmed in-house visit uses a different workflow from sponsored attendance** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The verified institutional counselor had a confirmed no-charge appointment and could open session notes from IHC Today. The two sponsored concern and benefit actions were unavailable on the checked consultation view.

Reader or process impact. A counselor may look for sponsor fields on a no-charge institutional visit or assume that they adjudicate a sponsored benefit from the clinical workflow.

Suggested next action. Identify the appointment program near its action list. Explain when the assigned professional records a sponsored concern and which staff role owns a sponsored benefit decision.

[Reviewed screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-ihc-professional-encounter-heading-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/guardian-and-specialist-handoffs-ihc-professional-open-session-notes-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-institutional-acceptance-and-clinical-handoffs).

### F-304

**Prescription print was readable while medication reconciliation was unavailable** · Observed workflow · Verified in GCP QA. Suggested priority Medium.

Observed. The checked institutional counselor could open Clinical history and the exact issued prescription print view. Medication reconciliation was unavailable, and the status signing action did not appear.

Reader or process impact. An assigned counselor may see the issued prescription and assume the same assignment permits recording medication status.

Suggested next action. Explain the difference between reading the issued copy and maintaining the reconciled medication status. Point the counselor to the role that can perform reconciliation.

[Reviewed screenshot](assets/screenshots/short-guides/institutional-prescription-handoffs-ihc-professional-ihc-professional-print-link-2026-12-02.png) · [Supporting screenshot](assets/screenshots/short-guides/institutional-prescription-handoffs-ihc-professional-ihc-professional-medication-result-2026-12-02.png) · [Evidence](personas/05-counselor-and-ihc-specialist.md#checked-institutional-prescription-handoffs).

## 4. Record findings during every remaining walkthrough

1. Record the exact persona, business scope, starting state, intended task and expected outcome. Use synthetic examples.
2. Describe what actually happens, including confusing ordering, unavailable actions, missing prerequisites, unexpected retention, validation and incomplete recovery. Distinguish a role boundary from a missing feature.
3. Link native before/action/result images and the guide. If an important control or dialog was not pictured, mark the evidence gap and capture it when supported; never create a simulated image as proof.
4. Name meaningful combinations that need separate checks: role, state, feature options, approval/review type, saved versus unsent, reload, changed context, conflicts and uncertain outcomes. An unchecked variation remains pending.
5. Separate confirmed behavior from interpretation and the proposed improvement. Record suggested team, impact, priority, reproduction context and remaining uncertainty.
6. When fixed, link the change and fresh verification; retain the original finding with a resolved status. A documentation workaround does not close a product or shared-renderer root cause.

Keep private operational incidents and sensitive findings in the private source of record. This public register contains safe product, process and documentation observations only. The existing documentation issue tracks the continuing work; no product change or release is authorized by a suggestion in this page.

---

← Previous: [Visual Guide](VISUAL_GUIDE.md) · [Knowledge Base Home](README.md) · [Getting Started](GETTING_STARTED.md) · [FAQ](FAQ.md) · Next: [Short Deck Library](decks/04-persona-feature-library.md) →

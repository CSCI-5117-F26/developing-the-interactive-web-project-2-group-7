# Module 2 Group Assignment

CSCI 5117, Fall 2026, [assignment description](https://canvas.umn.edu/courses/579310/pages/project-2)

## App Info:

* Team Name: HARMless
* App Name: 🌎 Plan-it
* App Link: <https://developing-the-interactive-web-proj-eta.vercel.app>

### Students

* **H**ema Poojitha Chandu, chand968@umn.edu
* **A**melia Vrieze, vriez051@umn.edu
* **R**ezky Dwisantika, dwisa001@umn.edu
* **M**ayli Winters, winte928@umn.edu

## Key Features

**Describe the most challenging features you implemented
(one sentence per bullet, maximum 4 bullets):**
* Push notifications: Scheduled daily to notify the owner and collaborators one week before, the day before and the day of an event, plus for unfinished to-dos that are due that day.
* Collaboration: Event owner can share one-time invite links to add collaborators that can then edit everything except deleting the event, can also see editing history.
* Calendar: monthly view built on shadcn-svelte's calendar, with dots on days that have events and a list of each day's events.


Which (if any) device integration(s) does your app support?
* Push and Notifications APIs: reminders show up as system notifications on phone and desktop, and tapping them opens the matching event or its to-do list.
* Web Share API: "Share Event" and "Share link" (collaboration invite) open the device's native share options and unsupported browsers can copy the text to the clipboard instead.


Which (if any) progressive web app feature(s) does your app support?
* Installable app
* You can still receive push notifications even if the app isn't open





## Testing Notes

**Is there anything special we need to know in order to effectively test your app? (optional):**

* Reminders go out once a day at about 8am Central. To get one, create an event for tomorrow or the day after, or a to-do due tomorrow; it shows up the next morning.
* Only the owner can delete an event or invite and remove collaborators. Collaborators can edit everything else and see the edit history.
* Invite a collaborator from Organizers on an event (Share link). Each link works once, for one person, and expires after 7 days. Open it in another account to join. Share Event sends the event details to guests through your device's share options.
  
## Screenshots of Site (complete)
<!--
**[Add a screenshot of each key page](https://stackoverflow.com/questions/10189356/how-to-add-screenshot-to-readmes-in-github-repository)
along with a very brief caption:** -->

### Sign up
<!-- ![](screenshots/login.png) -->
![](screenshots/signup.png)

### Home
![](screenshots/home.png)

### My Events
![](screenshots/my-events.png)

### Calendar
![](screenshots/calendar.png)

### Create an event: pick a type, fill in details, choose tools
![](screenshots/create-event-type.png)
![](screenshots/create-event-details.png)
![](screenshots/create-event-tools.png)
![](screenshots/event-created.png)

### Event details
![](screenshots/event-details.png)

### Edit event details
![](screenshots/edit-details.png)

### To-do list
![](screenshots/todo.png)

<!-- ### Wishlist
![](screenshots/wishlist.png) -->

### Guest list
![](screenshots/guest-list.png)

<!-- 
### Itinerary
![](screenshots/itinerary.png) -->

### Budget tracker
![](screenshots/budget.png)

<!-- ### Organizers and edit history
![](screenshots/organizers-and-history.png) -->

### Invite a collaborator with a one-time link
![](screenshots/invite-link.png)
![](screenshots/join-invite.png)

### Delete an event
![](screenshots/delete-event.png)



### Profile and notifications in dark-mode
![](screenshots/dark-mode.png)

## Mockup

<!-- **[Add images/photos that show your mockup](https://stackoverflow.com/questions/10189356/how-to-add-screenshot-to-readmes-in-github-repository) along with a very brief caption:** -->

[Link to Figma](https://www.figma.com/design/gbpX9Qh82GEYrpzjKzrwg2/5117--HARMless?node-id=578-2463&t=WlTZcjI9t9yDhzQg-0)
<!--
### Splash page (load screen), Signup, and Login
![](mockups/login-signup.png)

### Home page
![](mockups/home.png)

### Calendar view
![](mockups/calendar.png)

### Set up an event
![](mockups/event-setup.png)

### View/Modify event details
![](mockups/event-details.png)

### Todo list
![](mockups/todo.png)

### Wishlist
![](mockups/wishlist.png)

### Guest list
![](mockups/guestlist.png)

### Itinerary
![](mockups/itinerary.png)

### Budget Tracking
![](mockups/budget-tracking.png)

### My events view
![](mockups/my-events.png)

### Delete an event
![](mockups/delete-event.png)

### Profile and logout
![](mockups/profile.png)
-->

## External Dependencies

**Document integrations with 3rd Party code or services here.
Please do not document required libraries (e.g., VUE, Firebase, vuefire).**
* Google OAuth for SSO
* web-push (Web Push/VAPID) to send reminder notifications to devices that turned notifications on
* Vercel Cron Jobs (vercel.json) to run the daily reminder job at /api/cron/reminders (set to daily at about 8am Central)
* Nodemailer and Gmail SMTP to send sign-up verification and password reset emails
* Tailwind CSS and shadcn-svelte (bits-ui, tailwind-variants, tw-animate-css) for UI components such as the calendar and popovers
* @internationalized/date as the date handling for the calendar component
* Font Awesome and Hugeicons for icons used throughout the app
* Pure CSS
* Figtree (Fontsource) as the app's font
* ChatGPT (OpenAI) was used to generate the background images displayed throughout the app.


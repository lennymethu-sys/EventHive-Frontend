# EventHive

EventHive helps people in Nairobi discover and register for events — from tech meetups to music festivals. This is the frontend, built with React.

## What it looks like

A clean, dark-themed web app where you can browse events, register for them, and manage everything from a personal dashboard. Organizers get tools to create and manage their own events. Admins can oversee the whole platform.

## Built with

- React (create-react-app)
- React Router for navigation
- Axios for API calls
- Context API for auth state

## Running it locally

You'll need Node.js installed.

```bash
git clone https://github.com/lennymethu-sys/EventHive-Frontend.git
cd EventHive-Frontend
npm install
npm start
```

Opens at http://localhost:3000. You'll also need the backend running — see the backend repo for setup.

## Pages

The app has 9 routes:

- **Home** — hero section and featured events
- **Events** — browse everything that's on
- **Event Detail** — full info on a single event, with a register button
- **Login / Register** — auth pages with role selection (attendee or organizer)
- **Dashboard** — organizers manage their events here
- **My Tickets** — attendees see and cancel their registrations
- **Create Event** — organizers add new events (protected)
- **Admin** — platform-wide event management (admin only)

Routes that require login redirect to the login page automatically. Role-based routes redirect unauthorized users to the dashboard.

## Live app

https://eventhive-f.vercel.app

## License

MIT

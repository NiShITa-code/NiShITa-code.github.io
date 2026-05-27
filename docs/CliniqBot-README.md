# CliniqBot

CliniqBot is a WhatsApp-first healthcare appointment management platform for OPD clinics in India. It helps doctors modernize clinic operations by letting patients book appointments through WhatsApp while doctors and staff manage schedules, live queues, patient records, reminders, payments, cancellations, and refunds from a web dashboard.

Live product: https://cliniqbot.com/schedule

## Overview

Manual clinic operations create missed calls, long waiting times, no-shows, scattered records, and heavy dependence on staff coordination. CliniqBot replaces that with a digital workflow where:

- Patients book appointments through WhatsApp without installing a new app.
- Doctors configure weekly availability, slots, leave, and emergency delays.
- Patients receive automated appointment reminders, queue updates, cancellation messages, and follow-up reminders.
- Payments and refunds are handled as part of the appointment lifecycle.
- Patient history and e-prescriptions remain organized in one workflow.

The project is designed as a production-style full-stack system rather than a demo. It currently supports real doctors and real patient booking flows.

## Architecture

```text
Patient on WhatsApp
        |
        v
Meta WhatsApp Business API
        |
        v
Node.js / TypeScript Backend
        |
        +--> Appointment workflow service
        +--> Payment and refund service
        +--> Reminder and notification scheduler
        +--> Queue management service
        +--> Doctor dashboard API
        |
        v
PostgreSQL / NeonDB
        |
        v
React Doctor Dashboard
```

Core backend responsibilities:

- Validate doctor availability and prevent invalid bookings.
- Create appointments only after required booking state is complete.
- Persist appointment, patient, payment, refund, and queue status.
- Send WhatsApp notifications when booking state changes.
- Keep doctor dashboard views synchronized with patient-facing updates.

## Payment Workflow

The payment workflow is designed around a healthcare appointment lifecycle:

1. Patient starts an appointment booking conversation on WhatsApp.
2. Backend validates selected doctor, date, time slot, and patient details.
3. Backend creates a pending appointment and initializes a Razorpay payment.
4. Patient completes payment through the payment link or checkout flow.
5. Razorpay sends payment confirmation to the backend.
6. Backend marks appointment as confirmed.
7. Patient receives WhatsApp confirmation with appointment details.
8. Doctor dashboard shows the confirmed appointment in the queue and schedule.

Important engineering concerns:

- Idempotent payment confirmation handling.
- Clear appointment states: pending, paid, confirmed, cancelled, refunded.
- Defensive handling for abandoned or failed payments.
- Audit-friendly storage of payment IDs and appointment transitions.

## Refund Workflow

Refunds are handled when the doctor cancels, changes schedule, goes on leave, or triggers an operational update that invalidates a paid appointment.

1. Doctor or staff cancels or modifies an appointment from the dashboard.
2. Backend checks whether the appointment has a captured payment.
3. Backend calls Razorpay refund APIs for eligible paid appointments.
4. Refund status is stored against the appointment and payment record.
5. Patient receives a WhatsApp update explaining the cancellation or change.
6. Dashboard reflects cancelled/refunded status for clinic staff.

Important engineering concerns:

- Refunds should not be triggered twice for the same payment.
- Failed refund attempts should be visible and retryable.
- Patient messaging must stay consistent with the actual refund status.
- Doctor-initiated schedule changes should preserve operational history.

## Tech Stack

- Frontend: React.js, TypeScript
- Backend: Node.js, TypeScript, REST APIs
- Database: NeonDB / PostgreSQL
- Messaging: Meta WhatsApp Business Platform API
- Payments: Razorpay
- Deployment: Cloud-hosted web application
- Product surface: Doctor dashboard, WhatsApp patient flow, appointment scheduler

## Screenshots

Add screenshots here before making the CliniqBot repo public:

- Landing page showing the WhatsApp patient flow.
- Appointment booking flow on WhatsApp.
- Doctor dashboard weekly schedule.
- Live queue management view.
- Payment confirmation state.
- Refund/cancellation state.
- Patient history and e-prescription view.

Suggested format:

```md
![Doctor dashboard](docs/screenshots/doctor-dashboard.png)
![WhatsApp booking flow](docs/screenshots/whatsapp-booking-flow.png)
![Payment confirmation](docs/screenshots/payment-confirmation.png)
```

## Setup

```bash
git clone https://github.com/NiShITa-code/cliniqbot.git
cd cliniqbot
npm install
cp .env.example .env
npm run dev
```

Expected environment variables:

```bash
DATABASE_URL=
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_VERIFY_TOKEN=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
APP_BASE_URL=
```

Recommended local services:

- PostgreSQL database or NeonDB development branch.
- Meta WhatsApp sandbox or approved WhatsApp Business number.
- Razorpay test mode keys.

## Testing

Recommended test coverage:

- Unit tests for appointment state transitions.
- Unit tests for slot availability, leave, delay, and cancellation logic.
- Integration tests for Razorpay payment confirmation webhooks.
- Integration tests for refund creation and duplicate-refund prevention.
- API tests for doctor dashboard schedule and queue endpoints.
- End-to-end tests for patient booking, payment, cancellation, and WhatsApp notification flows.

Useful commands:

```bash
npm run test
npm run test:integration
npm run lint
npm run typecheck
```

## Future Improvements

- Add automated retry queue for failed WhatsApp notifications.
- Add admin-level monitoring for payment, refund, and webhook failures.
- Add role-based access for doctors, staff, and clinic admins.
- Add analytics for no-show rate, booking conversion, peak clinic hours, and refund volume.
- Add stronger audit logs for appointment and payment lifecycle events.
- Add accessibility review for dashboard forms and data tables.
- Add public API documentation for future clinic integrations.

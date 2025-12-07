# Resend Email Integration Setup Guide

This guide will help you set up email sending functionality for important pet events using Resend.

## What's Implemented

Your application now has email notification capabilities for important events:

- **Automatic emails** for high and critical priority events when they are created
- **Manual email sending** from event details (Calendar, Dashboard, or Event List views)
- **Professional HTML emails** with event details, pet information, and styled layouts
- **Spanish language support** in email templates

## Step 1: Sign Up for Resend

1. Visit [Resend.com](https://resend.com) and create a free account
2. Verify your email address
3. Create a new API Key from the dashboard

## Step 2: Get Your API Key

1. Go to your Resend dashboard
2. Navigate to "API Keys" section
3. Create a new API key
4. Copy the key (you'll need it in the next step)

## Step 3: Configure Environment Variables

You need to set up two environment variables in your Builder.io project settings:

### Using Builder.io Settings

1. Click [Open Settings](#open-settings) in the top menu
2. Look for "Environment Variables" section
3. Add the following variables:

**RESEND_API_KEY**
- Value: Your Resend API key (starts with `re_` or similar)
- Example: `re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

**RESEND_FROM_EMAIL** (Optional)
- Value: The "from" email address for notifications
- Example: `noreply@pet-calendar.app`
- Default: `noreply@pet-calendar.app`

**NEXT_PUBLIC_APP_URL** (Recommended)
- Value: Your deployed application URL
- Example: `https://your-app.com`
- This is used in email links to direct users back to the app

### Example Configuration

```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxx
RESEND_FROM_EMAIL=noreply@pet-calendar.app
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

## Step 4: Verify Your Email Domain (Optional but Recommended)

For production use, Resend recommends verifying your email domain:

1. Go to your Resend dashboard
2. Add your domain in the "Domains" section
3. Follow the verification steps with your DNS provider
4. Once verified, you can use custom email addresses like `noreply@yourdomain.com`

## Step 5: Test the Integration

### Automatic Emails (On Event Creation)
1. Go to [Create Event](#open-preview)
2. Create a new event with "High" or "Critical" priority
3. An email will automatically be sent to your account's email address

### Manual Emails (From Event Details)
1. Navigate to the Calendar page
2. Click on any event to open its details
3. Click the "Send Email" button (envelope icon)
4. You'll see a confirmation message when the email is sent

## Features

### Email Notifications Include:
- **Event Title**: What the event is about
- **Pet Information**: Which pet the event is for
- **Event Type**: Vaccination, Checkup, Grooming, etc.
- **Date & Time**: When the event is scheduled
- **Priority Level**: Visual indicator of importance
- **Description**: Any additional notes
- **Direct Links**: Links to view the event in your calendar

### Email Language
Emails are sent in Spanish by default with:
- Spanish event type labels
- Spanish priority indicators
- Spanish navigation links
- Professional formatting and styling

## Automatic Email Rules

Events trigger automatic emails when:
- **High Priority** events are created
- **Critical Priority** events are created

Manual email sending is available for all events regardless of priority.

## Troubleshooting

### "Email service not configured"
- Check that `RESEND_API_KEY` environment variable is set correctly
- Make sure the key starts with `re_`
- Verify you've saved the environment variables

### "Failed to send email"
- Verify your Resend API key is valid and active
- Check your Resend account hasn't reached usage limits
- Ensure the recipient email address is valid
- Check that your domain is verified (if using custom domain)

### Emails not sending automatically
- Verify the event priority is set to "High" or "Critical"
- Check browser console for any error messages
- Verify API key and environment variables are correctly set

### Email styling looks broken
- This is normal - some email clients have limited CSS support
- The email is designed to work across all major email clients
- If you see alignment issues, try opening in a different email client

## API Endpoint

The email sending API endpoint is at:
```
POST /api/events/send-email
```

### Request Body
```json
{
  "eventId": "event-uuid-here",
  "userId": "user-id-here"
}
```

### Response
```json
{
  "success": true,
  "message": "Email sent successfully"
}
```

## Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `RESEND_API_KEY` | Yes | - | Your Resend API key |
| `RESEND_FROM_EMAIL` | No | `noreply@pet-calendar.app` | Sender email address |
| `NEXT_PUBLIC_APP_URL` | No | `https://pet-calendar.app` | Your app's base URL |

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review your Resend dashboard for API logs
3. Ensure all environment variables are correctly set
4. Check browser console for error messages

## Next Steps

1. Set up your Resend API key [in settings](#open-settings)
2. Create a test event with high priority to verify emails work
3. Customize your domain for professional email addresses (optional)
4. Configure email preferences in your account settings

Happy emailing! 🐾📧

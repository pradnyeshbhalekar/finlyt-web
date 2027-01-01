// The Privacy Policy and Terms of Use, in plain words. Keep them true to what the app and its
// server do (the finlyt repo): when Finlyt starts collecting something new, sending data to a new
// service or keeping it for a different time, change the policy and its date.
import { CONTACT_EMAIL } from '../config'

export const UPDATED = '2 January 2027'

const Mail = () => (
  <a href={`mailto:${CONTACT_EMAIL}?subject=Finlyt`} className="text-brand underline-offset-4 hover:underline">
    {CONTACT_EMAIL}
  </a>
)

export const PRIVACY = {
  title: 'Privacy Policy',
  intro: (
    <>
      Finlyt is a free expense tracker made by one developer. This page says what Finlyt collects, why, who else handles
      it, and what you can do about it. Questions or requests: <Mail />.
    </>
  ),
  sections: [
    {
      h: 'What Finlyt collects',
      body: (
        <ul>
          <li>
            <b>From your Google account, when you sign in:</b> your name, email address, profile picture link and Google
            account ID. Finlyt never sees your Google password.
          </li>
          <li>
            <b>What you log:</b> expenses (amount, what it was, category, date, the account it was paid from and any note),
            money people owe you or you owe them (with the names you type), budgets, daily limits, plans, savings goals,
            trips, things you ask Finlyt to remember (such as your salary or rent), and your Ask Finlyt conversations.
          </li>
          <li>
            <b>Account names you type,</b> such as “Kotak” or “Cash”. Finlyt never asks for bank logins, card numbers or
            your UPI PIN.
          </li>
          <li>
            <b>What you paste or share to be read:</b> bank SMS you paste, payment screenshots you share to Finlyt, bill
            photos and voice notes. Photos and voice notes are read to work out the entry and aren’t stored afterwards. The
            text of bank SMS you paste is kept with the entries made from it.
          </li>
          <li>
            <b>From bank emails, only if you connect Gmail:</b> the amount, the name of who you paid or who paid you, the
            date and time, the payment’s reference number and the last 4 digits of the account. See “Bank emails” below.
          </li>
          <li>
            <b>Sign-in sessions:</b> for each phone you sign in on, the type of device and when the session was last used.
          </li>
        </ul>
      ),
    },
    {
      h: 'Permissions on your phone',
      body: (
        <ul>
          <li>
            <b>Microphone:</b> only while you’re recording, after you tap the mic.
          </li>
          <li>
            <b>Camera:</b> only when you open the scanner to scan a UPI QR or photograph a bill.
          </li>
          <li>
            <b>Notifications:</b> the reminders you choose and “your answer is ready” alerts. Reminders are scheduled on
            your phone.
          </li>
          <li>
            Finlyt does <b>not</b> read your SMS inbox, contacts, photos you haven’t shared with it, or your location.
            Reminder times and the theme stay on your phone.
          </li>
        </ul>
      ),
    },
    {
      h: 'Bank emails (Gmail)',
      body: (
        <>
          <p>
            <b>Finlyt only reads your bank’s UPI and debit card payment emails. Nothing else in your inbox is opened.</b> This is
            optional and off until you connect Gmail in the Android app’s settings. It works with Kotak for now.
          </p>
          <ul>
            <li>
              Google’s permission lets an app read all your email, because Google has none for a single sender. Finlyt uses
              it only to search for UPI and debit card payment emails from bankalerts@kotak.bank.in and no-reply@kotak.com, and to read
              those.
            </li>
            <li>
              The emails are read on your phone. The emails themselves, your balance and your Gmail access are never sent to
              Finlyt’s server. Only the payment details listed above are.
            </li>
            <li>Finlyt can’t send, change or delete your email.</li>
            <li>
              No AI reads these emails. A payment you save from one becomes an ordinary entry, so it’s covered by “AI that
              reads your entries” below when you ask Finlyt about your money.
            </li>
            <li>
              Turn it off at any time in Settings → Bank emails, or in your Google Account’s third-party connections. Payments
              already added stay until you delete them.
            </li>
          </ul>
        </>
      ),
    },
    {
      h: 'How it’s used',
      body: (
        <p>
          Only to run Finlyt: to sign you in, save and show your entries, work out your daily limit and plan, and answer
          your questions. Finlyt has no ads, doesn’t sell your data and doesn’t share it with anyone except the services
          below, which run parts of the app.
        </p>
      ),
    },
    {
      h: 'AI that reads your entries',
      body: (
        <>
          <p>
            What you type, say, paste or share to log an expense, and your Ask Finlyt questions together with the parts of
            your Finlyt data needed to answer them, are sent to Google’s Gemini API to be read. When Gemini is busy, they go
            to Groq’s API instead.
          </p>
          <p>
            Finlyt uses Gemini’s free tier. Under Google’s terms for its free tier, Google may use what’s sent to improve its
            products, and people at Google may read it after it has been separated from Finlyt’s account. So keep things
            you wouldn’t want anyone to read, such as full account numbers, out of your notes and questions.
          </p>
        </>
      ),
    },
    {
      h: 'Services that handle your data',
      body: (
        <ul>
          <li>
            <b>Neon</b> stores Finlyt’s database, and <b>Vercel</b> runs Finlyt’s server. Their servers may be outside India.
          </li>
          <li>
            <b>Google</b> signs you in and runs Gemini. <b>Groq</b> is the backup AI.
          </li>
          <li>
            <b>Expo</b> delivers app updates. When the app checks for one, it sends the app’s version and basic device
            details.
          </li>
          <li>
            <b>Brevo</b> sends Finlyt’s emails, such as the welcome email and feedback you send from the app, when email is
            switched on.
          </li>
          <li>
            <b>Render</b> hosts this website, and <b>Google Analytics</b> counts visits to it: pages viewed, the kind of
            device and browser, and the rough location. Analytics is on this website only, not in the app.
          </li>
        </ul>
      ),
    },
    {
      h: 'How long it’s kept',
      body: (
        <ul>
          <li>Your entries and settings are kept for as long as you have a Finlyt account.</li>
          <li>Ask Finlyt conversations you haven’t touched for 10 days are deleted automatically.</li>
          <li>Signing out ends the session on that phone.</li>
          <li>
            To delete your account and everything in it, email <Mail /> from the address you sign in with. It’s deleted
            within 30 days and you’ll get a reply when it’s done.
          </li>
        </ul>
      ),
    },
    {
      h: 'Your choices',
      body: (
        <ul>
          <li>You can see, change and delete your entries in the app at any time.</li>
          <li>You can turn off the microphone, camera and notifications for Finlyt in your phone’s settings.</li>
          <li>
            To ask for a copy of your data, a correction or deletion, email <Mail />.
          </li>
        </ul>
      ),
    },
    {
      h: 'Keeping it safe',
      body: (
        <p>
          Finlyt talks to its server over HTTPS, and your sign-in is kept in your phone’s secure storage. Each account
          only ever sees its own data. No system is perfectly secure, so if something ever goes wrong with your data,
          you’ll be told.
        </p>
      ),
    },
    {
      h: 'Children',
      body: <p>Finlyt is meant for people aged 18 and over.</p>,
    },
    {
      h: 'Changes',
      body: (
        <p>
          If this policy changes, the new version goes on this page with a new date. A change that affects your data in a
          big way will also be mentioned in the app.
        </p>
      ),
    },
  ],
}

export const TERMS = {
  title: 'Terms of Use',
  intro: (
    <>
      These terms apply when you use the Finlyt app or this website. Finlyt is a free app made by one developer. By using
      it you agree to these terms and to the <a href="/privacy/" className="text-brand underline-offset-4 hover:underline">Privacy Policy</a>.
      Questions: <Mail />.
    </>
  ),
  sections: [
    {
      h: 'What Finlyt is',
      body: (
        <p>
          A tool to record your spending, set a budget and daily limit, and ask questions about your money. It isn’t a
          bank, a payment app or a financial adviser, and nothing in it is financial advice.
        </p>
      ),
    },
    {
      h: 'Check what it works out',
      body: (
        <p>
          Finlyt uses AI to read what you type, say or share, and it can get things wrong: an amount, a category, who owes
          what. Daily limits, forecasts and answers are estimates based on what you’ve logged. Check them before you rely
          on them.
        </p>
      ),
    },
    {
      h: 'Payments',
      body: (
        <p>
          Finlyt never moves money. It only records payments you made in your payment app, such as GPay, which
          happen under that app’s terms and your bank’s. Finlyt isn’t responsible for payments, refunds or failed
          transactions.
        </p>
      ),
    },
    {
      h: 'Your account',
      body: (
        <ul>
          <li>You sign in with Google. Keep your phone and Google account secure: anyone with them can see your Finlyt.</li>
          <li>Only enter information you’re allowed to, including other people’s names when you split a bill.</li>
          <li>Sign-in may be limited to accounts the developer has added.</li>
        </ul>
      ),
    },
    {
      h: 'Fair use',
      body: (
        <p>
          Don’t use Finlyt to break the law, don’t try to get into other people’s accounts or Finlyt’s servers, and don’t
          overload or disrupt the service. Accounts that do may be suspended.
        </p>
      ),
    },
    {
      h: 'Installing the app',
      body: (
        <p>
          The Android app is shared as an APK from this website. Only download it from here: a copy from anywhere else may
          have been changed.
        </p>
      ),
    },
    {
      h: 'Your data',
      body: (
        <p>
          What you log stays yours. You let Finlyt store and process it to run the app, including sending it to the
          services named in the Privacy Policy. You can ask for it to be deleted at any time.
        </p>
      ),
    },
    {
      h: 'No guarantees',
      body: (
        <p>
          Finlyt is free and provided as it is. It runs on free services, so it may be slow or unavailable at times, and
          features may change or stop. As far as the law allows, the developer isn’t liable for any loss that comes from
          using Finlyt or not being able to use it.
        </p>
      ),
    },
    {
      h: 'Ending',
      body: (
        <p>
          You can stop using Finlyt at any time and ask for your account to be deleted. The developer may stop offering
          Finlyt; if that happens, you’ll be told in advance where possible, with a way to get a copy of your data.
        </p>
      ),
    },
    {
      h: 'Law and changes',
      body: (
        <p>
          These terms are governed by the laws of India. If they change, the new version goes on this page with a new
          date, and using Finlyt after that means you accept them.
        </p>
      ),
    },
  ],
}

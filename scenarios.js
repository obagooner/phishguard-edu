const scenarios = [
  {
    id: 1,
    type: "phishing",
    difficulty: "easy",
    title: "Password Reset Required",
    content_html: `
      <div class="email-preview">
        <strong>From:</strong> IT Helpdesk &lt;support@glob4l-itdesk.com&gt;<br><br>
        We detected multiple failed login attempts on your account.<br>
        To prevent temporary lockout, please reset your password.<br><br>
        <a href="#">https://glob4l-itdesk-reset.com</a>
      </div>
    `,
    clues: [
      "Misspelled domain name",
      "External password reset link",
      "Creates mild urgency"
    ],
    explanation:
      "This is phishing. Internal IT teams do not use external domains for password resets, and the sender domain contains a character substitution."
  },

  {
    id: 2,
    type: "legitimate",
    difficulty: "easy",
    title: "Scheduled System Maintenance",
    content_html: `
      <div class="email-preview">
        <strong>From:</strong> IT Operations &lt;it-ops@cloudsync.internal&gt;<br><br>
        Please note that scheduled maintenance will occur tonight between
        10:00 PM and 11:00 PM.<br><br>
        No action is required from employees.
      </div>
    `,
    clues: [
      "Internal domain",
      "No links",
      "No action requested"
    ],
    explanation:
      "This is legitimate. Informational messages from internal teams that require no action are common and safe."
  },

  {
    id: 3,
    type: "phishing",
    difficulty: "medium",
    title: "Shared File Notification",
    content_html: `
      <div class="email-preview">
        <strong>From:</strong> CloudSync Files &lt;files@cloudsync-share.net&gt;<br><br>
        A document titled <em>Updated Payroll Review</em> has been shared with you.<br>
        Access expires in 2 hours.<br><br>
        <a href="#">https://cloudsync-files-access.net</a>
      </div>
    `,
    clues: [
      "External file-sharing domain",
      "Expiration pressure",
      "Payroll theme increases curiosity"
    ],
    explanation:
      "This is phishing. Payroll-related documents are sensitive and should never be shared through unknown external systems."
  },

  {
    id: 4,
    type: "legitimate",
    difficulty: "medium",
    title: "HR Policy Announcement",
    content_html: `
      <div class="email-preview">
        <strong>From:</strong> HR Department &lt;hr@northstar.internal&gt;<br><br>
        An update to the remote work policy has been published on the company intranet.<br>
        Please review at your convenience.<br><br>
        Regards,<br>
        Human Resources
      </div>
    `,
    clues: [
      "Professional tone",
      "Internal sender",
      "No credential request"
    ],
    explanation:
      "This is legitimate. HR communications typically direct employees to internal platforms without requesting login details."
  },

  {
    id: 5,
    type: "phishing",
    difficulty: "medium",
    title: "Account Verification Page",
    content_html: `
      <div class="login-sim">
        <h3>Account Verification</h3>
        <input placeholder="Corporate Email">
        <input placeholder="Password" type="password">
        <button>Verify Account</button>
        <small>© Global Bank Example</small>
      </div>
    `,
    clues: [
      "Embedded credential form",
      "Generic branding",
      "No company context"
    ],
    explanation:
      "This is phishing. Organizations never request credentials through embedded email pages."
  },

  {
    id: 6,
    type: "legitimate",
    difficulty: "hard",
    title: "Expense Reimbursement Confirmation",
    content_html: `
      <div class="email-preview">
        <strong>From:</strong> Finance Team &lt;finance@northstar.internal&gt;<br><br>
        Your travel expense reimbursement has been approved and processed.<br>
        Reference ID: FIN-48219<br><br>
        No further action is required.
      </div>
    `,
    clues: [
      "Internal finance sender",
      "Reference ID provided",
      "No links"
    ],
    explanation:
      "This is legitimate. Financial confirmations commonly include reference IDs and do not request user interaction."
  },

  {
    id: 7,
    type: "phishing",
    difficulty: "hard",
    title: "Urgent Executive Request",
    content_html: `
      <div class="email-preview">
        <strong>From:</strong> Executive Office &lt;ceo@northstar-payments.co&gt;<br><br>
        I need you to process an urgent payment immediately.
        This is time-sensitive and confidential.<br><br>
        Reply as soon as possible.
      </div>
    `,
    clues: [
      "Authority pressure",
      "Secrecy request",
      "Unusual payment request"
    ],
    explanation:
      "This is phishing. Executive impersonation often relies on urgency and secrecy to bypass verification processes."
  },

  {
    id: 8,
    type: "phishing",
    difficulty: "medium",
    title: "Security Certificate Expiry Warning",
    content_html: `
      <div class="email-preview">
        <h3>CloudSync Security Team</h3>
        <p>Your security certificate is scheduled to expire.</p>
        <p>Renew now to avoid service interruption.</p>
        <button class="cta-button danger">Renew Now</button>
        <p class="sender">security@cloudsync-support.net</p>
      </div>
    `,
    clues: [
      "External sender domain",
      "Urgent CTA",
      "Certificate renewals via email"
    ],
    explanation:
      "This is phishing. Certificate renewals are managed internally, not through email CTAs."
  },

  {
    id: 9,
    type: "legitimate",
    difficulty: "medium",
    title: "Calendar Invite — Project Sync",
    content_html: `
      <div class="email-preview">
        <strong>Meeting:</strong> Weekly Project Sync<br>
        <strong>Organizer:</strong> product@cloudsync.internal<br>
        <strong>Agenda:</strong> Sprint progress and blockers
      </div>
    `,
    clues: [
      "Known internal organizer",
      "Agenda provided",
      "Normal workflow meeting"
    ],
    explanation:
      "This is legitimate. Internal calendar invites with context and known organizers are normal."
  },

  {
    id: 10,
    type: "phishing",
    difficulty: "medium",
    title: "Unexpected Calendar Invitation",
    content_html: `
      <div class="email-preview">
        <h3>Calendar Invitation</h3>
        <p><strong>Meeting:</strong> Quarterly Review</p>
        <p><strong>Organizer:</strong> operations@cloudsync.net</p>
        <button class="cta-button">Accept Invitation</button>
        <p class="note">No agenda or prior communication.</p>
      </div>
    `,
    clues: [
      "External organizer",
      "No agenda",
      "Blind acceptance CTA"
    ],
    explanation:
      "This is phishing. Unexpected calendar invites can be used to deliver malicious links or bypass filters."
  },

  {
  id: 11,
  type: "phishing",
  difficulty: "hard",
  title: "AI-Generated Meeting Summary",
  content_html: `
    <div class="email-preview">
      <h3>Meeting Summary & Action Items</h3>
      <p>You were mentioned in a recent meeting summary.</p>
      <p><strong>Project:</strong> Q2 Platform Review</p>
      <p><strong>Status:</strong> Action items pending confirmation (EOD)</p>

      <button class="cta-button">View My Mentions</button>

      <p class="sender">
        From: notifications@workspace-summary.ai
      </p>
    </div>
  `,
  clues: [
    "Sender domain does not match corporate or official workspace domains",
    "Urgency tied to vague project impact",
    "CTA button hides destination until clicked",
    "Generic signature with no support contact"
  ],
  explanation:
    "This is phishing. While AI-generated meeting summaries are common, this message uses a non-corporate sender domain, vague urgency, and a CTA button leading outside official collaboration tools. Legitimate platforms notify users inside the application or from verified domains.",
}

];

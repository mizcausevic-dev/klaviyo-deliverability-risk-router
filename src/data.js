export const snapshot = {
  platform: "Klaviyo",
  title: "Klaviyo Deliverability Risk Router",
  domain: "Lifecycle revenue governance",
  boardQuestion: "Where are Klaviyo sends creating revenue risk through consent, suppression, or deliverability drift?",
  liveSurface: "https://klaviyo.kineticgain.com/",
  signals: [
  {
    "Confidence": 90,
    "Owner": "Lifecycle marketing",
    "Recoverable": 15000,
    "Severity": 82,
    "Action": "Reconcile suppression source before next campaign",
    "Name": "Suppression list mismatch",
    "Area": "consent"
  },
  {
    "Confidence": 85,
    "Owner": "CRM lead",
    "Recoverable": 21000,
    "Severity": 74,
    "Action": "Throttle sends and split recovery audience",
    "Name": "High-frequency segment fatigue",
    "Area": "deliverability"
  },
  {
    "Confidence": 79,
    "Owner": "Revenue ops",
    "Recoverable": 8000,
    "Severity": 63,
    "Action": "Bind UTM and flow IDs to campaign ledger",
    "Name": "Flow revenue attribution gap",
    "Area": "measurement"
  }
]
};

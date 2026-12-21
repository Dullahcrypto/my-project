// Clinic facts in one place, so a phone number or opening time is changed once.
export const CLINIC = {
  name: 'Neuromed Medical Clinic',
  shortName: 'Neuromed Clinic',
  whatsapp: '2348131026221',
  phones: [
    { tel: '+2348131026221', label: '0813 102 6221' },
    { tel: '+2348100070670', label: '0810 007 0670' },
  ],
  addressLine1: '2nd Floor, Annex Building, Arewa Specialist Hospital & Diagnostics Centre',
  addressLine2: 'Plot 645, Alex Ekwueme Way, opposite Jabi Lake, Jabi, Abuja',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Arewa+Specialist+Hospital+Jabi+Abuja',
  hours: [
    { days: 'Monday to Friday', time: '9am to 7pm' },
    { days: 'Saturday', time: '10am to 2pm' },
  ],
  hoursNote: 'Special consults by appointment',
}

export const WHATSAPP_URL = `https://wa.me/${CLINIC.whatsapp}`

export const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260715_082433_69699cf8-444b-4484-93cc-053e57896dfd.mp4'

export const NAV_LINKS = [
  { href: '/#top', label: 'Home' },
  { href: '/#services', label: 'Services' },
  { href: '/#procedures', label: 'Procedures' },
  { href: '/#visit', label: 'Your visit' },
  { href: '/#reach-us', label: 'Contact' },
]

export const SERVICE_OPTIONS = [
  'Neurology consultation',
  'Internal medicine evaluation',
  'Neurosurgery (visiting)',
  'EEG / Video EEG',
  'Nerve conduction study / EMG',
  'Laboratory tests',
  'Therapeutic procedure',
  'Home / in-hospital EEG, NCS or EMG',
  'Seizure & epilepsy review',
  'Stroke follow-up',
] as const

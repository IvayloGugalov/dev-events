// Test fixtures for event creation tests
export const VALID_EVENT_DATA = {
  title: 'Test Developer Conference 2025',
  description:
    'A comprehensive conference covering the latest in web development, mobile apps, and cloud technologies. Join industry experts for three days of learning and networking.',
  overview: 'Premier developer conference featuring talks on React, Node.js, and cloud architecture.',
  image: 'https://example.com/event-image.jpg',
  venue: 'Tech Convention Center',
  location: 'San Francisco, CA',
  date: '2025-06-15',
  time: '09:00',
  mode: 'offline',
  audience: 'Full-stack Developers, UI/UX Designers, Product Managers',
  organizer: 'DevEvents Inc.',
  agenda: [
    'Opening keynote: Future of Web Development',
    'React 19 Deep Dive Workshop',
    'Lunch and networking session',
    'Building Scalable APIs',
    'Closing remarks and Q&A',
  ],
} as const

export const INVALID_EVENT_DATA = {
  // Empty title
  emptyTitle: {
    ...VALID_EVENT_DATA,
    title: '',
  },
  // Title too long (over 100 characters)
  titleTooLong: {
    ...VALID_EVENT_DATA,
    title: 'A'.repeat(101),
  },
  // Empty description
  emptyDescription: {
    ...VALID_EVENT_DATA,
    description: '',
  },
  // Description too long (over 1000 characters)
  descriptionTooLong: {
    ...VALID_EVENT_DATA,
    description: 'A'.repeat(1001),
  },
  // Empty overview
  emptyOverview: {
    ...VALID_EVENT_DATA,
    overview: '',
  },
  // Overview too long (over 500 characters)
  overviewTooLong: {
    ...VALID_EVENT_DATA,
    overview: 'A'.repeat(501),
  },
  // Empty image URL
  emptyImage: {
    ...VALID_EVENT_DATA,
    image: '',
  },
  // Empty venue
  emptyVenue: {
    ...VALID_EVENT_DATA,
    venue: '',
  },
  // Empty location
  emptyLocation: {
    ...VALID_EVENT_DATA,
    location: '',
  },
  // Empty date
  emptyDate: {
    ...VALID_EVENT_DATA,
    date: '',
  },
  // Invalid date format
  invalidDate: {
    ...VALID_EVENT_DATA,
    date: 'not-a-date',
  },
  // Empty time
  emptyTime: {
    ...VALID_EVENT_DATA,
    time: '',
  },
  // Invalid time format
  invalidTime: {
    ...VALID_EVENT_DATA,
    time: '25:00',
  },
  // Invalid mode
  invalidMode: {
    ...VALID_EVENT_DATA,
    mode: 'invalid',
  },
  // Empty audience
  emptyAudience: {
    ...VALID_EVENT_DATA,
    audience: '',
  },
  // Empty organizer
  emptyOrganizer: {
    ...VALID_EVENT_DATA,
    organizer: '',
  },
} as const

// Expected validation error messages
export const VALIDATION_ERRORS = {
  titleRequired: 'Title is required',
  titleTooLong: 'Title cannot exceed 100 characters',
  descriptionRequired: 'Description is required',
  descriptionTooLong: 'Description cannot exceed 1000 characters',
  overviewRequired: 'Overview is required',
  overviewTooLong: 'Overview cannot exceed 500 characters',
  imageRequired: 'Image URL is required',
  venueRequired: 'Venue is required',
  locationRequired: 'Location is required',
  dateRequired: 'Date is required',
  timeRequired: 'Time is required',
  audienceRequired: 'Audience is required',
  organizerRequired: 'Organizer is required',
} as const

// Form field selectors
export const SELECTORS = {
  form: 'form',
  title: 'input[name="title"]',
  description: 'textarea[name="description"]',
  overview: 'textarea[name="overview"]',
  image: 'input[name="image"]',
  venue: 'input[name="venue"]',
  location: 'input[name="location"]',
  dateButton: 'button[id="date"]',
  time: 'input[type="time"]',
  modeTrigger: '[role="combobox"]',
  modeOptions: '[data-radix-select-item]',
  audience: 'input[name="audience"]',
  organizer: 'input[name="organizer"]',
  agendaInput: (index: number) => `input[value][placeholder="Agenda item ${index + 1}"]`,
  addAgendaButton: 'button:has-text("Add Agenda Item")',
  removeAgendaButton: 'button:has-text("Remove")',
  submitButton: 'button[type="submit"]',
  cancelButton: 'a:has-text("Cancel")',
  errorMessage: '.text-destructive',
  characterCount: (field: string) => `span:has-text("${field}")`,
} as const

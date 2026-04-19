// Sample event data for TechFest 2026
export const departmentEvents = {
  ECE: [
    {
      id: 1,
      name: 'IoT & Smart Devices Workshop',
      department: 'ECE',
      date: '2026-03-15',
      time: '10:00 AM',
      venue: 'ECE Lab Building',
      price: 150,
      availableTickets: 50
    },
    {
      id: 2,
      name: 'Embedded Systems Masterclass',
      department: 'ECE',
      date: '2026-03-20',
      time: '2:00 PM',
      venue: 'ECE Seminar Hall',
      price: 200,
      availableTickets: 40
    }
  ],
  CSE: [
    {
      id: 3,
      name: 'Cloud Computing Workshop',
      department: 'CSE',
      date: '2026-03-16',
      time: '9:00 AM',
      venue: 'CSE Computer Lab',
      price: 180,
      availableTickets: 60
    },
    {
      id: 4,
      name: 'AI & Machine Learning Seminar',
      department: 'CSE',
      date: '2026-03-22',
      time: '11:00 AM',
      venue: 'CSE Auditorium',
      price: 250,
      availableTickets: 55
    }
  ],
  EEE: [
    {
      id: 5,
      name: 'Power Systems Innovation',
      department: 'EEE',
      date: '2026-03-17',
      time: '3:00 PM',
      venue: 'EEE Workshop',
      price: 160,
      availableTickets: 45
    },
    {
      id: 6,
      name: 'Renewable Energy Solutions',
      department: 'EEE',
      date: '2026-03-23',
      time: '10:30 AM',
      venue: 'EEE Lab',
      price: 140,
      availableTickets: 50
    }
  ],
  Mechanical: [
    {
      id: 7,
      name: 'Robotics & Automation',
      department: 'Mechanical',
      date: '2026-03-18',
      time: '1:00 PM',
      venue: 'Mechanical Workshop',
      price: 200,
      availableTickets: 35
    },
    {
      id: 8,
      name: '3D Design & Additive Manufacturing',
      department: 'Mechanical',
      date: '2026-03-24',
      time: '4:00 PM',
      venue: 'Mechanical Lab',
      price: 170,
      availableTickets: 40
    }
  ],
  Chemical: [
    {
      id: 9,
      name: 'Green Chemistry Innovations',
      department: 'Chemical',
      date: '2026-03-19',
      time: '2:30 PM',
      venue: 'Chemical Lab',
      price: 120,
      availableTickets: 55
    },
    {
      id: 10,
      name: 'Biochemical Processing Workshop',
      department: 'Chemical',
      date: '2026-03-25',
      time: '11:00 AM',
      venue: 'Chemical Seminar Hall',
      price: 130,
      availableTickets: 50
    }
  ]
};

export const departments = [
  { name: 'ECE', color: '#FF6B9D' },
  { name: 'CSE', color: '#4ECDC4' },
  { name: 'EEE', color: '#45B7D1' },
  { name: 'Mechanical', color: '#FFA07A' },
  { name: 'Chemical', color: '#98D8C8' }
];

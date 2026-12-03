export type MockNotification = {
  date: string;
  id: string;
  isRead: boolean;
  kind: string;
  link: string;
  message: string;
  params?: Record<string, string>;
  title: string;
};

let rows: MockNotification[] = [
  {
    date: '3h ago',
    id: '1',
    isRead: true,
    kind: 'info',
    link: '',
    message: 'Weekly report summary is ready.',
    title: '14 new weekly reports',
  },
  {
    date: 'just now',
    id: '2',
    isRead: false,
    kind: 'info',
    link: '',
    message: 'Zhu Pianyou replied to you.',
    title: 'New reply',
  },
  {
    date: '2024-01-01',
    id: '3',
    isRead: false,
    kind: 'info',
    link: '',
    message: 'Qu Lili commented on your post.',
    title: 'New comment',
  },
  {
    date: '1d ago',
    id: '4',
    isRead: false,
    kind: 'warning',
    link: '',
    message: 'A task is waiting for you.',
    title: 'Todo reminder',
  },
  {
    date: '1d ago',
    id: '5',
    isRead: false,
    kind: 'info',
    link: '/workspace',
    message: 'Open the workspace example.',
    title: 'Workspace example',
  },
];

export function listNotifications() {
  return rows;
}

export function readNotification(id: string) {
  const item = rows.find((row) => row.id === id);
  if (item) {
    item.isRead = true;
  }
}

export function readAllNotifications() {
  rows.forEach((item) => {
    item.isRead = true;
  });
}

export function dismissNotification(id: string) {
  rows = rows.filter((row) => row.id !== id);
}

export function clearNotifications() {
  rows = [];
}

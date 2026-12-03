import type { NotificationItem } from '@vben/layouts';

import { $t } from '#/locales';
import { requestClient } from '#/api/request';

export type AppNotification = {
  id: string;
  title: string;
  message: string;
  params?: Record<string, string>;
  date: string;
  isRead: boolean;
  link: string;
  kind: string;
};

function noticeAvatar(kind: string) {
  const fill = kind === 'warning' ? '#d97706' : '#2563eb';
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="20" fill="${fill}"/></svg>`,
  )}`;
}

export function toNotificationItem(item: AppNotification): NotificationItem {
  return {
    avatar: noticeAvatar(item.kind),
    date: item.date,
    id: item.id,
    isRead: item.isRead,
    link: item.link,
    message: $t(item.message, item.params),
    title: $t(item.title, item.params),
  };
}

export function getNotificationsApi() {
  return requestClient.get<AppNotification[]>('/notifications');
}

export function readNotificationApi(id: string) {
  return requestClient.put('/notifications/read', { id });
}

export function readAllNotificationsApi() {
  return requestClient.put('/notifications/read-all');
}

export function dismissNotificationApi(id: string) {
  return requestClient.put('/notifications/dismiss', { id });
}

export function clearNotificationsApi() {
  return requestClient.put('/notifications/clear');
}

<script lang="ts" setup>
import type { NotificationItem } from '@vben/layouts';

import { computed, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

import { AuthenticationLoginExpiredModal } from '@vben/common-ui';
import { useWatermark } from '@vben/hooks';
import {
  BasicLayout,
  LockScreen,
  Notification,
  UserDropdown,
} from '@vben/layouts';
import { useI18n } from '@vben/locales';
import { preferences, usePreferences } from '@vben/preferences';
import { useAccessStore, useUserStore } from '@vben/stores';

import { $t } from '#/locales';
import { useAuthStore } from '#/store';
import {
  type AppNotification,
  clearNotificationsApi,
  dismissNotificationApi,
  getNotificationsApi,
  readAllNotificationsApi,
  readNotificationApi,
  toNotificationItem,
} from '#/api';
import LoginForm from '#/views/_core/authentication/login.vue';

const noticeRows = ref<AppNotification[]>([]);
const { locale } = useI18n();

const router = useRouter();
const userStore = useUserStore();
const authStore = useAuthStore();
const accessStore = useAccessStore();
const { destroyWatermark, updateWatermark } = useWatermark();
const { isDark } = usePreferences();
const notifications = computed(() => {
  locale.value;
  return noticeRows.value.map((item) => toNotificationItem(item));
});
const showDot = computed(() =>
  noticeRows.value.some((item) => !item.isRead),
);

const currentRole = computed(() => {
  const role = userStore.userInfo?.roles?.[0];
  if (role === 'admin') {
    return $t('page.user.roleAdmin');
  }
  return role ?? '';
});

const usernameAt = computed(() => {
  const username = userStore.userInfo?.username;
  return username ? `@${username}` : '';
});

const menus = computed(() => [
  {
    handler: () => {
      router.push({ name: 'Profile' });
    },
    icon: 'lucide:user',
    text: $t('page.auth.profile'),
  },
]);

const avatar = computed(() => {
  return userStore.userInfo?.avatar ?? preferences.app.defaultAvatar;
});

async function handleLogout() {
  await authStore.logout(false);
}

async function loadNotifications() {
  noticeRows.value = await getNotificationsApi();
}

function handleNoticeClear() {
  void clearNotificationsApi().then(() => {
    noticeRows.value = [];
  });
}

async function markRead(id: number | string) {
  await readNotificationApi(String(id));
  const item = noticeRows.value.find((row) => row.id === String(id));
  if (item) {
    item.isRead = true;
  }
}

async function remove(id: number | string) {
  await dismissNotificationApi(String(id));
  noticeRows.value = noticeRows.value.filter((row) => row.id !== String(id));
}

async function handleMakeAll() {
  await readAllNotificationsApi();
  noticeRows.value.forEach((item) => (item.isRead = true));
}

const viewAll = () => {};

const handleClick = (item: NotificationItem) => {
  if (item.link) {
    navigateTo(item.link, item.query, item.state);
  }
};

function navigateTo(
  link: string,
  query?: Record<string, any>,
  state?: Record<string, any>,
) {
  if (link.startsWith('http://') || link.startsWith('https://')) {
    window.open(link, '_blank');
  } else {
    router.push({
      path: link,
      query: query || {},
      state,
    });
  }
}

watch(
  () => ({
    enable: preferences.app.watermark,
    content: preferences.app.watermarkContent,
    isDark: isDark.value,
  }),
  async ({ enable, content, isDark: isDarkValue }) => {
    if (enable) {
      const watermarkColor = isDarkValue
        ? 'rgba(255, 255, 255, 0.12)'
        : 'rgba(0, 0, 0, 0.12)';

      await updateWatermark({
        advancedStyle: {
          colorStops: [
            {
              color: watermarkColor,
              offset: 0,
            },
            {
              color: watermarkColor,
              offset: 1,
            },
          ],
          type: 'linear',
        },
        content:
          content ||
          `${userStore.userInfo?.username} - ${userStore.userInfo?.realName}`,
      });
    } else {
      destroyWatermark();
    }
  },
  {
    immediate: true,
  },
);

onMounted(() => {
  void loadNotifications();
});
</script>

<template>
  <BasicLayout
    :avatar
    :text="userStore.userInfo?.realName"
    @clear-preferences-and-logout="handleLogout"
    @logout="handleLogout"
  >
    <template #user-dropdown>
      <UserDropdown
        :avatar
        :menus
        :text="userStore.userInfo?.realName"
        :description="usernameAt"
        :tag-text="currentRole"
        avatar-dot-class="!-bottom-1 !-right-1 border-2 size-4 bg-green-500"
        @clear-preferences-and-logout="handleLogout"
        @logout="handleLogout"
      />
    </template>
    <template #notification>
      <Notification
        :dot="showDot"
        :notifications="notifications"
        @clear="handleNoticeClear"
        @read="(item) => item.id && markRead(item.id)"
        @remove="(item) => item.id && remove(item.id)"
        @make-all="handleMakeAll"
        @on-click="handleClick"
        @view-all="viewAll"
      />
    </template>
    <template #extra>
      <AuthenticationLoginExpiredModal
        v-model:open="accessStore.loginExpired"
        :avatar
      >
        <LoginForm />
      </AuthenticationLoginExpiredModal>
    </template>
    <template #lock-screen>
      <LockScreen :avatar @to-login="handleLogout" />
    </template>
  </BasicLayout>
</template>

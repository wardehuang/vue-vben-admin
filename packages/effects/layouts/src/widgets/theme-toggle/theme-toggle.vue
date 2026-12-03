<script lang="ts" setup>
import type { ThemeModeType } from '@vben/types';

import { computed, nextTick } from 'vue';

import { MoonStar, Scroll, Sun, SunMoon } from '@vben/icons';
import { $t } from '@vben/locales';
import { preferences, updatePreferences } from '@vben/preferences';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  VbenIconButton,
} from '@vben-core/shadcn-ui';

defineOptions({
  name: 'ThemeToggle',
});

const PRESETS = computed(() => [
  {
    icon: Sun,
    label: $t('preferences.theme.light'),
    value: 'light' as const,
  },
  {
    icon: Scroll,
    label: $t('preferences.theme.paper'),
    value: 'paper' as const,
  },
  {
    icon: MoonStar,
    label: $t('preferences.theme.dark'),
    value: 'dark' as const,
  },
  {
    icon: SunMoon,
    label: $t('preferences.followSystem'),
    value: 'auto' as const,
  },
]);

const currentIcon = computed(() => {
  return (
    PRESETS.value.find((item) => item.value === preferences.theme.mode)?.icon ??
    Sun
  );
});

function isDarkMode(mode: ThemeModeType) {
  if (mode === 'dark') {
    return true;
  }
  if (mode === 'auto') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}

function applyThemeMode(mode: ThemeModeType, event?: MouseEvent) {
  if (mode === preferences.theme.mode) {
    return;
  }

  const isAppearanceTransition =
    // @ts-expect-error startViewTransition is not in the current DOM lib target
    document.startViewTransition &&
    event &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!isAppearanceTransition) {
    updatePreferences({ theme: { mode } });
    return;
  }

  const x = event.clientX;
  const y = event.clientY;
  const endRadius = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  const nextDark = isDarkMode(mode);

  const transition = document.startViewTransition(async () => {
    updatePreferences({ theme: { mode } });
    await nextTick();
  });

  transition.ready.then(() => {
    const clipPath = [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${endRadius}px at ${x}px ${y}px)`,
    ];
    const animate = document.documentElement.animate(
      {
        clipPath: nextDark ? [...clipPath].toReversed() : clipPath,
      },
      {
        duration: 450,
        easing: 'ease-in',
        pseudoElement: nextDark
          ? '::view-transition-old(root)'
          : '::view-transition-new(root)',
      },
    );
    animate.onfinish = () => {
      transition.skipTransition();
    };
  });
}
</script>
<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child class="flex items-center gap-1">
      <VbenIconButton class="hover:animate-[shrink_0.3s_ease-in-out]">
        <component :is="currentIcon" class="size-4 text-foreground" />
      </VbenIconButton>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start">
      <DropdownMenuItem
        v-for="item in PRESETS"
        :key="item.value"
        :class="
          item.value === preferences.theme.mode
            ? 'bg-accent text-accent-foreground'
            : ''
        "
        class="text-foreground/80 data-[state=checked]:bg-accent data-[state=checked]:text-accent-foreground mb-1 cursor-pointer"
        @click="(event) => applyThemeMode(item.value, event)"
      >
        <component :is="item.icon" class="mr-2 size-4" />
        {{ item.label }}
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

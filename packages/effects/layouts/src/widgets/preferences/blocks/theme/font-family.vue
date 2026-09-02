<script setup lang="ts">
import { computed } from 'vue';

import { $t } from '@vben/locales';
import { FONT_FAMILY_PRESETS } from '@vben/preferences';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@vben-core/shadcn-ui';

defineOptions({
  name: 'PreferenceFontFamily',
});

const modelValue = defineModel<string>({
  default: 'system',
});

const knownValues = new Set(FONT_FAMILY_PRESETS.map((item) => item.value));
if (!knownValues.has(modelValue.value)) {
  modelValue.value = 'system';
}

const items = computed(() =>
  FONT_FAMILY_PRESETS.map((item) => ({
    css: item.css,
    label: $t(`preferences.theme.fontFamilyOptions.${item.value}`),
    value: item.value,
  })),
);
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <Select v-model="modelValue">
      <SelectTrigger class="h-8 w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem
          v-for="item in items"
          :key="item.value"
          :value="item.value"
        >
          <span :style="{ fontFamily: item.css }">{{ item.label }}</span>
        </SelectItem>
      </SelectContent>
    </Select>
    <div class="text-xs text-muted-foreground">
      {{ $t('preferences.theme.fontFamilyTip') }}
    </div>
  </div>
</template>

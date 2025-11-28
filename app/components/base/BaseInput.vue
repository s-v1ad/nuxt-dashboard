<script setup lang="ts">
type TProps = {
  type?: string;
  id: string;
  disabled?: boolean;
  placeholder?: string;
  filter?: 'number' | 'text';
};

// Props
withDefaults(defineProps<TProps>(), {
  type: 'text',
  placeholder: '',
  filter: 'text'
});

// Models
const model = defineModel<string | number>();
</script>

<template>
  <div class="input">
    <input :id v-model="model" :type class="input__value" :placeholder :disabled />
  </div>
</template>

<style scoped lang="scss">
@use '@styles/components/base/input';
</style>

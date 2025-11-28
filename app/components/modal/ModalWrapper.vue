<script setup lang="ts">
// Stores
const modalStore = useModalStore();

// Computed
// -- store state
const { layers } = toRefs(modalStore);

function onClickOutside() {
  console.log('Clicked outside modal');
}
</script>

<template>
  <Teleport to="body">
    <div
      v-for="(modal, index) in layers"
      :key="`modal-${modal.modalName}-${index}`"
      class="modal"
      aria-modal="true"
      role="dialog"
    >
      <Transition :name="modal.overlay.transition" mode="out-in">
        <div v-if="modal.overlay.isShown" class="modal__overlay" @click.self="onClickOutside">
          <div class="modal__body">
            <Transition :name="modal.content.transition" mode="out-in">
              <component :is="modal.component" v-if="modal.content.isShown" v-bind="modal.props" />
            </Transition>
          </div>
        </div>
      </Transition>
    </div>
  </Teleport>
</template>

<style scoped lang="scss">
@use '@styles/components/modals/modal';
</style>

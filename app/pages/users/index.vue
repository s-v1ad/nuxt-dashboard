<script setup lang="ts">
import type { CreateUserRequest } from '@/repository/modules/users/users.types.api';
import type { IModalCreateUserProps } from '@/types/modals/modal-user-create';
import { USERS_REQUEST_KEYS } from '~/repository/modules/users/users.module';

// Utils
const { $api } = useNuxtApp();
// const router = useRouter();
const route = useRoute();

// Stores
const modalStore = useModalStore();

// Data
// const { data: usersData } = await $api.users.getAll({}, {});

const {
  data: usersData,
  refresh: refreshUsers,
  clear: clearUserCache,
  pending: pendingUsers
} = await $api.users.getAll();

// Methods
// -- store methods
const { openModal, closeModal } = modalStore;

// -- local methods
function onCreateUser() {
  const pending = ref<boolean>(false);

  async function onSendRequest(payload: CreateUserRequest) {
    try {
      pending.value = true;
      await $api.users.create(payload);
      clearUserCache();
      await refreshUsers();
      closeModal();
    } catch (error) {
      console.log(error);
    } finally {
      pending.value = false;
    }
  }

  openModal<IModalCreateUserProps>('ModalUserCreate', {
    props: {
      pending,
      onClose: closeModal,
      onSubmit: onSendRequest
    }
  });
}
</script>

<template>
  <div class="users">
    <div class="users__filters">
      <!-- <BaseInput id="search" v-model="params.q" placeholder="Search" /> -->
      <BaseButton @click="onCreateUser">Create</BaseButton>
    </div>

    <div v-if="pendingUsers">Loading...</div>

    <div v-else-if="usersData?.users.length" class="users__content">
      <UserCard v-for="user in usersData?.users" :key="user.id" :user="user" />
    </div>

    <div v-else>Empty</div>
  </div>
</template>

<style scoped lang="scss">
@use '@styles/pages/users';
</style>

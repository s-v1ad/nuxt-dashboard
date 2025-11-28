<script setup lang="ts">
import type { CreateUserRequest } from '~/repository/modules/users/users.types.api';
import type { IModalCreateUserProps } from '~/types/modals/modal-user-create';

// Data
// -- props
defineProps<IModalCreateUserProps>();

// -- local state
const formData = reactive<CreateUserRequest>({ firstName: '', lastName: '', age: 0 });
</script>

<template>
  <ModalLayoutDefault title="Create user" @on-close="onClose">
    <form class="create-form" @submit.prevent="onSubmit(formData)">
      <BaseField v-slot="{ id }" label="First Name" name="firstName" class="field--white">
        <BaseInput :id="id" v-model="formData.firstName" placeholder="Enter your username" />
      </BaseField>

      <BaseField v-slot="{ id }" label="Last Name" name="lastName" class="field--white">
        <BaseInput :id="id" v-model="formData.lastName" placeholder="Enter your username" />
      </BaseField>

      <BaseField v-slot="{ id }" label="Age" name="age" class="field--white">
        <BaseInput :id="id" v-model="formData.age" type="number" placeholder="Enter your age" />
      </BaseField>
      <BaseButton :pending="unref(pending)">Create</BaseButton>
    </form>
  </ModalLayoutDefault>
</template>

<style scoped lang="scss">
.create-form {
  display: grid;
  gap: function.rem(12);
}
</style>

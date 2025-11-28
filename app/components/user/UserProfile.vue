<script setup lang="ts">
import type { IUser } from '@/types/user';

const props = defineProps<{ user: IUser }>();
</script>

<template>
  <div class="profile">
    <div class="profile__photo" :class="{ 'profile__photo--admin': user?.role === 'admin' }">
      <span class="profile__admin">{{ user.role.toLocaleUpperCase() }}</span>
      <BaseAvatar :src="user?.image" size="large" class="profile__image" />
    </div>
    <div class="profile__info">
      <ul class="profile__list">
        <li class="profile__value">
          Username: <span>{{ user?.username }}</span>
        </li>
        <li class="profile__value">
          Email: <span>{{ user?.email }}</span>
        </li>
        <li class="profile__value">
          First name: <span>{{ user?.firstName }}</span>
        </li>
        <li class="profile__value">
          Last name: <span>{{ user?.lastName }}</span>
        </li>

        <li class="profile__value">
          Age: <span>{{ user?.age }}</span>
        </li>
      </ul>
    </div>
    <div v-if="user.company" class="profile__block">
      <ul class="profile__list">
        <li class="profile__value">
          Company: <span>{{ user.company.name }}</span>
        </li>
        <li class="profile__value">
          Company address: <span>{{ user.company.address.city }}</span>
        </li>
        <li class="profile__value">
          Company postal code: <span>{{ user.company.address.postalCode }}</span>
        </li>
        <li class="profile__value">
          Company state: <span>{{ user.company.address.state }}</span>
        </li>
      </ul>
    </div>
    <div class="profile__block">
      <ul class="profile__list">
        <li class="profile__value">
          Card type: <span>{{ user.bank.cardType }}</span>
        </li>
        <li class="profile__value">
          Card number: <span>{{ user.bank.cardNumber }}</span>
        </li>
        <li class="profile__value">
          Card currency: <span>{{ user.bank.currency }}</span>
        </li>
        <li class="profile__value">
          Card IBAN: <span>{{ user.bank.iban }}</span>
        </li>
        <li class="profile__value">
          Card expire: <span>{{ user.bank.cardExpire }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@styles/pages/profile';
</style>

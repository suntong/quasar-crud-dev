<template>
  <q-form class="q-pa-md q-col-gutter-y-md" @submit="emitSubmit">
    <div class="row q-gutter-md">
      <q-input
        v-model="item.firstName"
        :label="$t('user.firstName')"
        :error="Boolean(violations?.firstName)"
        :error-message="violations?.firstName"
        name="firstName"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.firstName = undefined"
          />
        </template>
      </q-input>
      <q-input
        v-model="item.lastName"
        :label="$t('user.lastName')"
        :error="Boolean(violations?.lastName)"
        :error-message="violations?.lastName"
        name="lastName"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.lastName = undefined"
          />
        </template>
      </q-input>
      <q-input
        v-model="item.name"
        :label="$t('user.name')"
        :error="Boolean(violations?.name)"
        :error-message="violations?.name"
        name="name"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.name = undefined"
          />
        </template>
      </q-input>
    </div>

    <div>
      <q-btn label="Submit" type="submit" color="primary" />
      <q-btn
        label="Reset"
        type="reset"
        color="primary"
        flat
        class="q-ml-sm"
        @click="resetForm"
      />
    </div>
  </q-form>
</template>

<script lang="ts" setup>
import { Ref, ref, toRef } from 'vue';
import type { User } from 'src/types/user';
import type { SubmissionErrors } from 'src/types/error';

let props = defineProps<{
  values?: User;
  errors?: SubmissionErrors;
}>();

const violations = toRef(props, 'errors');

let item: Ref<User> = ref({});

if (props.values) {
  item.value = {
    ...props.values,
  };
}

function resetForm() {
  item.value = { ...props.values };
}

let emit = defineEmits<{
  (e: 'submit', item: User): void;
}>();

function emitSubmit() {
  emit('submit', item.value);
}
</script>

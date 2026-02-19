<template>
  <q-form class="q-pa-md q-col-gutter-y-md" @submit="emitSubmit">
    <div class="row q-gutter-md">
      <q-input
        v-model="item.title"
        :label="$t('parchment.title')"
        :error="Boolean(violations?.title)"
        :error-message="violations?.title"
        name="title"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.title = undefined"
          />
        </template>
      </q-input>
      <q-input
        v-model="item.description"
        :label="$t('parchment.description')"
        :error="Boolean(violations?.description)"
        :error-message="violations?.description"
        name="description"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.description = undefined"
          />
        </template>
      </q-input>
      <q-input
        v-model="item.id"
        :label="$t('parchment.id')"
        :error="Boolean(violations?.id)"
        :error-message="violations?.id"
        name="id"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.id = undefined"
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
import type { Parchment } from 'src/types/parchment';
import type { SubmissionErrors } from 'src/types/error';

let props = defineProps<{
  values?: Parchment;
  errors?: SubmissionErrors;
}>();

const violations = toRef(props, 'errors');

let item: Ref<Parchment> = ref({});

if (props.values) {
  item.value = {
    ...props.values,
  };
}

function resetForm() {
  item.value = { ...props.values };
}

let emit = defineEmits<{
  (e: 'submit', item: Parchment): void;
}>();

function emitSubmit() {
  emit('submit', item.value);
}
</script>

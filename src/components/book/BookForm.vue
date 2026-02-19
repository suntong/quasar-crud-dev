<template>
  <q-form class="q-pa-md q-col-gutter-y-md" @submit="emitSubmit">
    <div class="row q-gutter-md">
      <q-input
        v-model="item.book"
        :label="$t('book.book')"
        :error="Boolean(violations?.book)"
        :error-message="violations?.book"
        name="book"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.book = undefined"
          />
        </template>
      </q-input>
      <q-input
        v-model="item.title"
        :label="$t('book.title')"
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
        v-model="item.author"
        :label="$t('book.author')"
        :error="Boolean(violations?.author)"
        :error-message="violations?.author"
        name="author"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.author = undefined"
          />
        </template>
      </q-input>
      <q-input
        v-model="item.condition"
        :label="$t('book.condition')"
        :error="Boolean(violations?.condition)"
        :error-message="violations?.condition"
        name="condition"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.condition = undefined"
          />
        </template>
      </q-input>
      <q-input
        v-model="item.rating"
        :label="$t('book.rating')"
        :error="Boolean(violations?.rating)"
        :error-message="violations?.rating"
        name="rating"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.rating = undefined"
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
import type { Book } from 'src/types/book';
import type { SubmissionErrors } from 'src/types/error';

let props = defineProps<{
  values?: Book;
  errors?: SubmissionErrors;
}>();

const violations = toRef(props, 'errors');

let item: Ref<Book> = ref({});

if (props.values) {
  item.value = {
    ...props.values,
  };
}

function resetForm() {
  item.value = { ...props.values };
}

let emit = defineEmits<{
  (e: 'submit', item: Book): void;
}>();

function emitSubmit() {
  emit('submit', item.value);
}
</script>

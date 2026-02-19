<template>
  <q-form class="q-pa-md q-col-gutter-y-md" @submit="emitSubmit">
    <div class="row q-gutter-md">
      <q-input
        v-model="item.user"
        :label="$t('review.user')"
        :error="Boolean(violations?.user)"
        :error-message="violations?.user"
        name="user"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.user = undefined"
          />
        </template>
      </q-input>
      <q-input
        v-model="item.book"
        :label="$t('review.book')"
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
        v-model="item.publishedAt"
        :label="$t('review.publishedAt')"
        :error="Boolean(violations?.publishedAt)"
        :error-message="violations?.publishedAt"
        name="publishedAt"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.publishedAt = undefined"
          />
        </template>
      </q-input>
      <q-input
        v-model="item.body"
        :label="$t('review.body')"
        :error="Boolean(violations?.body)"
        :error-message="violations?.body"
        name="body"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.body = undefined"
          />
        </template>
      </q-input>
      <q-input
        v-model="item.rating"
        :label="$t('review.rating')"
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
      <q-input
        v-model="item.letter"
        :label="$t('review.letter')"
        :error="Boolean(violations?.letter)"
        :error-message="violations?.letter"
        name="letter"
        type="text"
        bottom-slots
        filled
        class="col-12 col-md-4"
      >
        <template #append>
          <q-icon
            name="close"
            class="cursor-pointer"
            @click.prevent.stop="item.letter = undefined"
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
import { formatDateInput } from 'src/utils/date';
import type { Review } from 'src/types/review';
import type { SubmissionErrors } from 'src/types/error';

let props = defineProps<{
  values?: Review;
  errors?: SubmissionErrors;
}>();

const violations = toRef(props, 'errors');

let item: Ref<Review> = ref({});

if (props.values) {
  item.value = {
    ...props.values,
    user: props.values.user?.['@id'],
        book: props.values.book?.['@id'],
      };
}

function resetForm() {
  item.value = { ...props.values };
}

let emit = defineEmits<{
  (e: 'submit', item: Review): void;
}>();

function emitSubmit() {
  emit('submit', item.value);
}
</script>

<template>
  <Toolbar>
    <template #left>
      <Breadcrumb :values="breadcrumb" />
    </template>
  </Toolbar>

  <Form :errors="violations" @submit="create" />

  <Loading :showing="isLoading" />
</template>

<script lang="ts" setup>
import { onBeforeUnmount } from "vue";
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import Toolbar from 'components/common/CommonToolbar.vue';
import Breadcrumb from 'components/common/CommonBreadcrumb.vue';
import Loading from 'components/common/CommonLoading.vue';
import Form from 'components/book/BookForm.vue';
import { useBookCreateStore } from 'stores/book/create';
import { useBreadcrumb } from 'src/composables/breadcrumb';
import { useWatchErrors } from 'src/composables/errors';
import type { Book } from 'src/types/book';

const router = useRouter();
const breadcrumb = useBreadcrumb();

const bookCreateStore = useBookCreateStore();
const { created, isLoading, violations, error } = storeToRefs(bookCreateStore);

async function create(item: Book) {
  await bookCreateStore.create(item);

  if (!created?.value) {
    return;
  }

  router.push({ name: 'BookUpdate', params: { id: created?.value?.['@id'] } });
}

useWatchErrors([error]);

onBeforeUnmount(() => {
  bookCreateStore.$reset();
});
</script>

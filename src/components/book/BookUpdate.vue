<template>
  <div>
    <Toolbar :actions="['delete']" @delete="deleteItem">
      <template #left>
        <Breadcrumb :values="breadcrumb" :item="item" />
      </template>
    </Toolbar>

    <Form v-if="item" :values="item" :errors="violations" @submit="update" />

    <Loading :showing="isLoading || deleteLoading" />
  </div>
</template>

<script lang="ts" setup>
import { onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import Toolbar from 'components/common/CommonToolbar.vue';
import Breadcrumb from 'components/common/CommonBreadcrumb.vue';
import Loading from 'components/common/CommonLoading.vue';
import Form from 'components/book/BookForm.vue';
import { useBookUpdateStore } from 'stores/book/update';
import { useBookDeleteStore } from 'stores/book/delete';
import { useNotifications } from 'src/composables/notifications';
import { useBreadcrumb } from 'src/composables/breadcrumb';
import { useWatchErrors } from 'src/composables/errors';
import { useMercureItem } from 'src/composables/mercureItem';
import type { Book } from 'src/types/book';

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const breadcrumb = useBreadcrumb();
const { displaySuccessNotification } = useNotifications();

const bookUpdateStore = useBookUpdateStore();
const {
  retrieved: item,
  updated,
  isLoading,
  error,
  violations,
} = storeToRefs(bookUpdateStore);

const bookDeleteStore = useBookDeleteStore();
const { isLoading: deleteLoading, error: deleteError } =
  storeToRefs(bookDeleteStore);

useMercureItem({
  store: bookUpdateStore,
  deleteStore: bookDeleteStore,
  redirectRouteName: 'BookList',
});

await bookUpdateStore.retrieve(decodeURIComponent(route.params.id as string));

async function deleteItem() {
  if (!item?.value) {
    bookUpdateStore.setError('No book found. Please reload');
    return;
  }

  await bookDeleteStore.deleteItem(item?.value);

  router.push({ name: 'BookList' });
}

async function update(item: Book) {
  await bookUpdateStore.update(item);

  if (!updated?.value) {
    return;
  }

  displaySuccessNotification(`${item['@id']} ${t('updated')}.`);
}

useWatchErrors([error, deleteError]);

onBeforeUnmount(() => {
  bookUpdateStore.$reset();
  bookDeleteStore.$reset();
});
</script>

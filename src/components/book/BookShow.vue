<template>
  <Toolbar :actions="['delete']" @delete="deleteItem">
    <template #left>
      <Breadcrumb :values="breadcrumb" />
    </template>
  </Toolbar>

  <div v-if="item" class="table-responsive">
    <q-markup-table>
      <thead>
        <tr>
          <th>{{ $t('field') }}</th>
          <th>{{ $t('value') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{{ $t('book.book') }}</td>

          <td>
            <router-link
              v-if="router.hasRoute('BookShow')"
              :to="{ name: 'BookShow', params: { id: item.book } }"
            >
              {{ item.book }}
            </router-link>

            <p v-else>
              {{ item.book }}
            </p>
          </td>
        </tr>
        <tr>
          <td>{{ $t('book.title') }}</td>

          <td>
            {{ item.title }}
                      </td>
        </tr>
        <tr>
          <td>{{ $t('book.author') }}</td>

          <td>
            {{ item.author }}
                      </td>
        </tr>
        <tr>
          <td>{{ $t('book.condition') }}</td>

          <td>
            {{ item.condition }}
                      </td>
        </tr>
        <tr>
          <td>{{ $t('book.rating') }}</td>

          <td>
            {{ item.rating }}
                      </td>
        </tr>
      </tbody>
    </q-markup-table>
  </div>

  <Loading :showing="isLoading" />
</template>

<script lang="ts" setup>
import { onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import Toolbar from 'components/common/CommonToolbar.vue';
import Breadcrumb from 'components/common/CommonBreadcrumb.vue';
import Loading from 'components/common/CommonLoading.vue';
import { useBookShowStore } from 'stores/book/show';
import { useBookDeleteStore } from 'stores/book/delete';
import { useBreadcrumb } from 'src/composables/breadcrumb';
import { useWatchErrors } from 'src/composables/errors';
import { useMercureItem } from 'src/composables/mercureItem';

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const breadcrumb = useBreadcrumb();

const bookShowStore = useBookShowStore();
const { retrieved: item, isLoading, error } = storeToRefs(bookShowStore);

const bookDeleteStore = useBookDeleteStore();
const { deleted, error: deleteError } = storeToRefs(bookDeleteStore);

useMercureItem({
  store: bookShowStore,
  deleteStore: bookDeleteStore,
  redirectRouteName: 'BookList',
});

await bookShowStore.retrieve(decodeURIComponent(route.params.id as string));

async function deleteItem() {
  if (!item?.value) {
    bookDeleteStore.setError(t('This item does not exist anymore'));
    return;
  }

  await bookDeleteStore.deleteItem(item.value);

  if (!deleted?.value) {
    return;
  }

  router.push({ name: 'BookList' });
}

useWatchErrors([error, deleteError]);

onBeforeUnmount(() => {
  bookShowStore.$reset();
});
</script>

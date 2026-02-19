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
          <td>{{ $t('review.user') }}</td>

          <td>
            <router-link
              v-if="router.hasRoute('UserShow')"
              :to="{ name: 'UserShow', params: { id: item.user['@id'] } }"
            >
              {{ item.user['@id'] }}
            </router-link>

            <p v-else>
              {{ item.user['@id'] }}
            </p>
          </td>
        </tr>
        <tr>
          <td>{{ $t('review.book') }}</td>

          <td>
            <router-link
              v-if="router.hasRoute('BookShow')"
              :to="{ name: 'BookShow', params: { id: item.book['@id'] } }"
            >
              {{ item.book['@id'] }}
            </router-link>

            <p v-else>
              {{ item.book['@id'] }}
            </p>
          </td>
        </tr>
        <tr>
          <td>{{ $t('review.publishedAt') }}</td>

          <td>
            {{ formatDateTime(item.publishedAt) }}
          </td>
        </tr>
        <tr>
          <td>{{ $t('review.body') }}</td>

          <td>
            {{ item.body }}
                      </td>
        </tr>
        <tr>
          <td>{{ $t('review.rating') }}</td>

          <td>
            {{ item.rating }}
                      </td>
        </tr>
        <tr>
          <td>{{ $t('review.letter') }}</td>

          <td>
            {{ item.letter }}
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
import { useReviewShowStore } from 'stores/review/show';
import { formatDateTime } from 'src/utils/date';
import { useReviewDeleteStore } from 'stores/review/delete';
import { useBreadcrumb } from 'src/composables/breadcrumb';
import { useWatchErrors } from 'src/composables/errors';
import { useMercureItem } from 'src/composables/mercureItem';

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const breadcrumb = useBreadcrumb();

const reviewShowStore = useReviewShowStore();
const { retrieved: item, isLoading, error } = storeToRefs(reviewShowStore);

const reviewDeleteStore = useReviewDeleteStore();
const { deleted, error: deleteError } = storeToRefs(reviewDeleteStore);

useMercureItem({
  store: reviewShowStore,
  deleteStore: reviewDeleteStore,
  redirectRouteName: 'ReviewList',
});

await reviewShowStore.retrieve(decodeURIComponent(route.params.id as string));

async function deleteItem() {
  if (!item?.value) {
    reviewDeleteStore.setError(t('This item does not exist anymore'));
    return;
  }

  await reviewDeleteStore.deleteItem(item.value);

  if (!deleted?.value) {
    return;
  }

  router.push({ name: 'ReviewList' });
}

useWatchErrors([error, deleteError]);

onBeforeUnmount(() => {
  reviewShowStore.$reset();
});
</script>

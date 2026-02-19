<template>
  <Toolbar :actions="['add']" @add="goToCreatePage">
    <template #left>
      <Breadcrumb :values="breadcrumb" />
    </template>
  </Toolbar>

  <q-banner v-if="deleted" class="bg-positive text-white q-ma-md">
    {{ deleted['@id'] }} deleted.
  </q-banner>
  <q-banner v-if="mercureDeleted" class="bg-positive text-white q-ma-md">
    {{ mercureDeleted['@id'] }} deleted by another user.
  </q-banner>


  <q-table
    :pagination="pagination"
    :rows="items"
    :columns="columns"
    :rows-per-page-options="[30]"
    :loading="isLoading"
    :no-data-label="$t('unavail')"
    :no-results-label="$t('noresults')"
    :loading-label="$t('loading')"
    :rows-per-page-label="$t('recPerPage')"
    row-key="id"
    flat
    wrap-cells
    @request="sendRequest"
  >
    <template #body-cell-actions="{ row }">
      <ActionCell
        :actions="['show', 'update', 'delete']"
        @show="goToShowPage(row)"
        @update="goToUpdatePage(row)"
        @delete="deleteItem(row)"
      />
    </template>

    <template #body-cell-user="{ value }">
      <td>
        <router-link
          v-if="router.hasRoute('UserShow')"
          :to="{ name: 'UserShow', params: { id: value['@id'] } }"
        >
          {{ value['@id'] }}
        </router-link>

        <p v-else>
          {{ value['@id'] }}
        </p>
      </td>
    </template>
        <template #body-cell-book="{ value }">
      <td>
        <router-link
          v-if="router.hasRoute('BookShow')"
          :to="{ name: 'BookShow', params: { id: value['@id'] } }"
        >
          {{ value['@id'] }}
        </router-link>

        <p v-else>
          {{ value['@id'] }}
        </p>
      </td>
    </template>
    
    <template #pagination="{ pagesNumber }">
      <template v-if="view">
        <q-btn
          v-if="pagesNumber > 2"
          :to="view['hydra:first'] ? view['hydra:first'] : { name: 'BookList' }"
          :disable="!view['hydra:previous']"
          icon="first_page"
          color="grey-8"
          round
          dense
          flat
        />

        <q-btn
          :to="
            !view['hydra:previous'] ||
            view['hydra:previous'] === view['hydra:first']
              ? { name: 'BookList' }
              : view['hydra:previous']
          "
          :disable="!view['hydra:previous']"
          icon="chevron_left"
          color="grey-8"
          round
          dense
          flat
        />

        <q-btn
          :to="view['hydra:next'] ? view['hydra:next'] : '#'"
          :disable="!view['hydra:next']"
          icon="chevron_right"
          color="grey-8"
          round
          dense
          flat
        />

        <q-btn
          v-if="pagesNumber > 2"
          :to="view['hydra:last'] ? view['hydra:last'] : '#'"
          :disable="!view['hydra:next']"
          icon="last_page"
          color="grey-8"
          round
          dense
          flat
        />
      </template>
    </template>
  </q-table>
</template>

<script lang="ts" setup>
import { onBeforeUnmount, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import Toolbar from 'components/common/CommonToolbar.vue';
import Breadcrumb from 'components/common/CommonBreadcrumb.vue';
import ActionCell from 'components/common/CommonActionCell.vue';
import { formatDateTime } from 'src/utils/date';
import { useReviewListStore } from 'stores/review/list';
import { useReviewDeleteStore } from 'stores/review/delete';
import { useBreadcrumb } from 'src/composables/breadcrumb';
import { useWatchErrors } from 'src/composables/errors';
import { useMercureList } from 'src/composables/mercureList';
import type { Review } from 'src/types/review';
import type { Pagination } from 'src/types/list';

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const breadcrumb = useBreadcrumb();

const reviewListStore = useReviewListStore();
const { items, totalItems, view, error, isLoading } = storeToRefs(reviewListStore);

const reviewDeleteStore = useReviewDeleteStore();
const { deleted, mercureDeleted } = storeToRefs(reviewDeleteStore);

const page = ref('1');
const pagination: Pagination = {
  sortBy: undefined,
  descending: false,
  page: 1,
  rowsPerPage: 3,
  rowsNumber: 1,
};
const columns = [
  { name: 'actions', label: t('actions'), field: '' },
  { name: 'id', field: '@id', label: t('id') },
  {
    name: 'user',
    field: 'user',
    label: t('review.user'),
  },
  {
    name: 'book',
    field: 'book',
    label: t('review.book'),
  },
  {
    name: 'publishedAt',
    field: 'publishedAt',
    label: t('review.publishedAt'),
    format: (value: string) => {
      return formatDateTime(value);
    },
  },
  {
    name: 'body',
    field: 'body',
    label: t('review.body'),
  },
  {
    name: 'rating',
    field: 'rating',
    label: t('review.rating'),
  },
  {
    name: 'letter',
    field: 'letter',
    label: t('review.letter'),
  },
];

watch(
  () => route.query.page,
  (newPage) => {
    page.value = newPage as string;
    sendRequest();
  },
  { immediate: true }
);

async function sendRequest() {
  await reviewListStore.getItems(page.value, {  });
}

useMercureList({ store: reviewListStore, deleteStore: reviewDeleteStore });

await sendRequest();

pagination.rowsPerPage = items.value.length;
pagination.rowsNumber = totalItems.value;


function goToCreatePage() {
  router.push({ name: 'ReviewCreate' });
}

function goToShowPage(item: Review) {
  router.push({
    name: 'ReviewShow',
    params: { id: item['@id'] },
  });
}

function goToUpdatePage(item: Review) {
  router.push({
    name: 'ReviewUpdate',
    params: { id: item['@id'] },
  });
}

async function deleteItem(item: Review) {
  await reviewDeleteStore.deleteItem(item);

  sendRequest();
}

useWatchErrors([error]);

onBeforeUnmount(() => {
  reviewDeleteStore.$reset();
});
</script>

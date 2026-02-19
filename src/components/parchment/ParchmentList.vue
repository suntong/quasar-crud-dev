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
import { useParchmentListStore } from 'stores/parchment/list';
import { useParchmentDeleteStore } from 'stores/parchment/delete';
import { useBreadcrumb } from 'src/composables/breadcrumb';
import { useWatchErrors } from 'src/composables/errors';
import { useMercureList } from 'src/composables/mercureList';
import type { Parchment } from 'src/types/parchment';
import type { Pagination } from 'src/types/list';

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const breadcrumb = useBreadcrumb();

const parchmentListStore = useParchmentListStore();
const { items, totalItems, view, error, isLoading } = storeToRefs(parchmentListStore);

const parchmentDeleteStore = useParchmentDeleteStore();
const { deleted, mercureDeleted } = storeToRefs(parchmentDeleteStore);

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
    name: 'title',
    field: 'title',
    label: t('parchment.title'),
  },
  {
    name: 'description',
    field: 'description',
    label: t('parchment.description'),
  },
  {
    name: 'id',
    field: 'id',
    label: t('parchment.id'),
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
  await parchmentListStore.getItems(page.value, {  });
}

useMercureList({ store: parchmentListStore, deleteStore: parchmentDeleteStore });

await sendRequest();

pagination.rowsPerPage = items.value.length;
pagination.rowsNumber = totalItems.value;


function goToCreatePage() {
  router.push({ name: 'ParchmentCreate' });
}

function goToShowPage(item: Parchment) {
  router.push({
    name: 'ParchmentShow',
    params: { id: item['@id'] },
  });
}

function goToUpdatePage(item: Parchment) {
  router.push({
    name: 'ParchmentUpdate',
    params: { id: item['@id'] },
  });
}

async function deleteItem(item: Parchment) {
  await parchmentDeleteStore.deleteItem(item);

  sendRequest();
}

useWatchErrors([error]);

onBeforeUnmount(() => {
  parchmentDeleteStore.$reset();
});
</script>

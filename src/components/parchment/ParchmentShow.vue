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
          <td>{{ $t('parchment.title') }}</td>

          <td>
            {{ item.title }}
                      </td>
        </tr>
        <tr>
          <td>{{ $t('parchment.description') }}</td>

          <td>
            {{ item.description }}
                      </td>
        </tr>
        <tr>
          <td>{{ $t('parchment.id') }}</td>

          <td>
            {{ item.id }}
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
import { useParchmentShowStore } from 'stores/parchment/show';
import { useParchmentDeleteStore } from 'stores/parchment/delete';
import { useBreadcrumb } from 'src/composables/breadcrumb';
import { useWatchErrors } from 'src/composables/errors';
import { useMercureItem } from 'src/composables/mercureItem';

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const breadcrumb = useBreadcrumb();

const parchmentShowStore = useParchmentShowStore();
const { retrieved: item, isLoading, error } = storeToRefs(parchmentShowStore);

const parchmentDeleteStore = useParchmentDeleteStore();
const { deleted, error: deleteError } = storeToRefs(parchmentDeleteStore);

useMercureItem({
  store: parchmentShowStore,
  deleteStore: parchmentDeleteStore,
  redirectRouteName: 'ParchmentList',
});

await parchmentShowStore.retrieve(decodeURIComponent(route.params.id as string));

async function deleteItem() {
  if (!item?.value) {
    parchmentDeleteStore.setError(t('This item does not exist anymore'));
    return;
  }

  await parchmentDeleteStore.deleteItem(item.value);

  if (!deleted?.value) {
    return;
  }

  router.push({ name: 'ParchmentList' });
}

useWatchErrors([error, deleteError]);

onBeforeUnmount(() => {
  parchmentShowStore.$reset();
});
</script>

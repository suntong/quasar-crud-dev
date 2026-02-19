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
import Form from 'components/parchment/ParchmentForm.vue';
import { useParchmentUpdateStore } from 'stores/parchment/update';
import { useParchmentDeleteStore } from 'stores/parchment/delete';
import { useNotifications } from 'src/composables/notifications';
import { useBreadcrumb } from 'src/composables/breadcrumb';
import { useWatchErrors } from 'src/composables/errors';
import { useMercureItem } from 'src/composables/mercureItem';
import type { Parchment } from 'src/types/parchment';

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const breadcrumb = useBreadcrumb();
const { displaySuccessNotification } = useNotifications();

const parchmentUpdateStore = useParchmentUpdateStore();
const {
  retrieved: item,
  updated,
  isLoading,
  error,
  violations,
} = storeToRefs(parchmentUpdateStore);

const parchmentDeleteStore = useParchmentDeleteStore();
const { isLoading: deleteLoading, error: deleteError } =
  storeToRefs(parchmentDeleteStore);

useMercureItem({
  store: parchmentUpdateStore,
  deleteStore: parchmentDeleteStore,
  redirectRouteName: 'ParchmentList',
});

await parchmentUpdateStore.retrieve(decodeURIComponent(route.params.id as string));

async function deleteItem() {
  if (!item?.value) {
    parchmentUpdateStore.setError('No parchment found. Please reload');
    return;
  }

  await parchmentDeleteStore.deleteItem(item?.value);

  router.push({ name: 'ParchmentList' });
}

async function update(item: Parchment) {
  await parchmentUpdateStore.update(item);

  if (!updated?.value) {
    return;
  }

  displaySuccessNotification(`${item['@id']} ${t('updated')}.`);
}

useWatchErrors([error, deleteError]);

onBeforeUnmount(() => {
  parchmentUpdateStore.$reset();
  parchmentDeleteStore.$reset();
});
</script>

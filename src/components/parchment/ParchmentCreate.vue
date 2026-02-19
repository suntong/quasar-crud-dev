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
import Form from 'components/parchment/ParchmentForm.vue';
import { useParchmentCreateStore } from 'stores/parchment/create';
import { useBreadcrumb } from 'src/composables/breadcrumb';
import { useWatchErrors } from 'src/composables/errors';
import type { Parchment } from 'src/types/parchment';

const router = useRouter();
const breadcrumb = useBreadcrumb();

const parchmentCreateStore = useParchmentCreateStore();
const { created, isLoading, violations, error } = storeToRefs(parchmentCreateStore);

async function create(item: Parchment) {
  await parchmentCreateStore.create(item);

  if (!created?.value) {
    return;
  }

  router.push({ name: 'ParchmentUpdate', params: { id: created?.value?.['@id'] } });
}

useWatchErrors([error]);

onBeforeUnmount(() => {
  parchmentCreateStore.$reset();
});
</script>

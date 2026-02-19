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
import Form from 'components/review/ReviewForm.vue';
import { useReviewCreateStore } from 'stores/review/create';
import { useBreadcrumb } from 'src/composables/breadcrumb';
import { useWatchErrors } from 'src/composables/errors';
import type { Review } from 'src/types/review';

const router = useRouter();
const breadcrumb = useBreadcrumb();

const reviewCreateStore = useReviewCreateStore();
const { created, isLoading, violations, error } = storeToRefs(reviewCreateStore);

async function create(item: Review) {
  await reviewCreateStore.create(item);

  if (!created?.value) {
    return;
  }

  router.push({ name: 'ReviewUpdate', params: { id: created?.value?.['@id'] } });
}

useWatchErrors([error]);

onBeforeUnmount(() => {
  reviewCreateStore.$reset();
});
</script>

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
          <td>{{ $t('user.firstName') }}</td>

          <td>
            {{ item.firstName }}
                      </td>
        </tr>
        <tr>
          <td>{{ $t('user.lastName') }}</td>

          <td>
            {{ item.lastName }}
                      </td>
        </tr>
        <tr>
          <td>{{ $t('user.name') }}</td>

          <td>
            {{ item.name }}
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
import { useUserShowStore } from 'stores/user/show';
import { useUserDeleteStore } from 'stores/user/delete';
import { useBreadcrumb } from 'src/composables/breadcrumb';
import { useWatchErrors } from 'src/composables/errors';
import { useMercureItem } from 'src/composables/mercureItem';

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const breadcrumb = useBreadcrumb();

const userShowStore = useUserShowStore();
const { retrieved: item, isLoading, error } = storeToRefs(userShowStore);

const userDeleteStore = useUserDeleteStore();
const { deleted, error: deleteError } = storeToRefs(userDeleteStore);

useMercureItem({
  store: userShowStore,
  deleteStore: userDeleteStore,
  redirectRouteName: 'UserList',
});

await userShowStore.retrieve(decodeURIComponent(route.params.id as string));

async function deleteItem() {
  if (!item?.value) {
    userDeleteStore.setError(t('This item does not exist anymore'));
    return;
  }

  await userDeleteStore.deleteItem(item.value);

  if (!deleted?.value) {
    return;
  }

  router.push({ name: 'UserList' });
}

useWatchErrors([error, deleteError]);

onBeforeUnmount(() => {
  userShowStore.$reset();
});
</script>

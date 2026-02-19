import { defineStore } from "pinia";
import api from "src/utils/api";
import type { Review } from "src/types/review";

interface State {
  deleted?: Review;
  mercureDeleted?: Review;
  isLoading: boolean;
  error?: string;
}

export const useReviewDeleteStore = defineStore("reviewDelete", {
  state: (): State => ({
    deleted: undefined,
    mercureDeleted: undefined,
    isLoading: false,
    error: undefined,
  }),

  actions: {
    async deleteItem(item: Review) {
      this.toggleLoading();

      if (!item?.["@id"]) {
        this.setError("No review found. Please reload");
        return;
      }

      try {
        await api(item["@id"], { method: "DELETE" });

        this.toggleLoading();
        this.setDeleted(item);
        this.setMercureDeleted(undefined);
      } catch (error) {
        this.toggleLoading();

        if (error instanceof Error) {
          this.setError(error.message);
        }
      }
    },

    toggleLoading() {
      this.isLoading = !this.isLoading;
    },

    setDeleted(deleted: Review) {
      this.deleted = deleted;
    },

    setMercureDeleted(mercureDeleted?: Review) {
      this.mercureDeleted = mercureDeleted;
    },

    setError(error: string) {
      this.error = error;
    },
  },
});

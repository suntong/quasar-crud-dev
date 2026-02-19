import { defineStore } from "pinia";
import { SubmissionError } from "src/utils/error";
import api from "src/utils/api";
import type { Review } from "src/types/review";
import type { SubmissionErrors } from "src/types/error";

interface State {
  created?: Review;
  isLoading: boolean;
  error?: string;
  violations?: SubmissionErrors;
}

export const useReviewCreateStore = defineStore("reviewCreate", {
  state: (): State => ({
    created: undefined,
    isLoading: false,
    error: undefined,
    violations: undefined,
  }),

  actions: {
    async create(payload: Review) {
      this.setError(undefined);
      this.setViolations(undefined);
      this.toggleLoading();

      try {
        const response = await api("admin/reviews", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        const data: Review = await response.json();

        this.toggleLoading();
        this.setCreated(data);
      } catch (error) {
        this.toggleLoading();

        if (error instanceof SubmissionError) {
          this.setViolations(error.errors);
          this.setError(error.errors._error);
          return;
        }

        if (error instanceof Error) {
          this.setError(error.message);
        }
      }
    },

    setCreated(created: Review) {
      this.created = created;
    },

    toggleLoading() {
      this.isLoading = !this.isLoading;
    },

    setError(error: string | undefined) {
      this.error = error;
    },

    setViolations(violations: SubmissionErrors | undefined) {
      this.violations = violations;
    },
  },
});

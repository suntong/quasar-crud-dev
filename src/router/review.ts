import type { BreadcrumbValue } from "types/breadcrumb";

const list: BreadcrumbValue = {
  label: "ReviewList",
  icon: "whatshot",
};
const create: BreadcrumbValue = {
  label: "ReviewCreate",
  icon: "whatshot",
};
const update: BreadcrumbValue = {
  label: "ReviewUpdate",
  icon: "whatshot",
};
const show: BreadcrumbValue = {
  label: "ReviewShow",
  icon: "whatshot",
};

export default [
  {
    name: list.label,
    path: "/reviews/",
    component: () => import("pages/review/PageList.vue"),
    meta: {
      breadcrumb: [list],
    },
  },
  {
    name: create.label,
    path: "/reviews/create",
    component: () => import("pages/review/PageCreate.vue"),
    meta: {
      breadcrumb: [{ ...list, to: { name: list.label } }, create],
    },
  },
  {
    name: update.label,
    path: "/reviews/edit/:id",
    component: () => import("pages/review/PageUpdate.vue"),
    meta: {
      breadcrumb: [{ ...list, to: { name: list.label } }, update],
    },
  },
  {
    name: show.label,
    path: "/reviews/show/:id",
    component: () => import("pages/review/PageShow.vue"),
    meta: {
      breadcrumb: [{ ...list, to: { name: list.label } }, show],
    },
  },
];

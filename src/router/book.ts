import type { BreadcrumbValue } from "types/breadcrumb";

const list: BreadcrumbValue = {
  label: "BookList",
  icon: "whatshot",
};
const create: BreadcrumbValue = {
  label: "BookCreate",
  icon: "whatshot",
};
const update: BreadcrumbValue = {
  label: "BookUpdate",
  icon: "whatshot",
};
const show: BreadcrumbValue = {
  label: "BookShow",
  icon: "whatshot",
};

export default [
  {
    name: list.label,
    path: "/books/",
    component: () => import("pages/book/PageList.vue"),
    meta: {
      breadcrumb: [list],
    },
  },
  {
    name: create.label,
    path: "/books/create",
    component: () => import("pages/book/PageCreate.vue"),
    meta: {
      breadcrumb: [{ ...list, to: { name: list.label } }, create],
    },
  },
  {
    name: update.label,
    path: "/books/edit/:id",
    component: () => import("pages/book/PageUpdate.vue"),
    meta: {
      breadcrumb: [{ ...list, to: { name: list.label } }, update],
    },
  },
  {
    name: show.label,
    path: "/books/show/:id",
    component: () => import("pages/book/PageShow.vue"),
    meta: {
      breadcrumb: [{ ...list, to: { name: list.label } }, show],
    },
  },
];

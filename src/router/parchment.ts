import type { BreadcrumbValue } from "types/breadcrumb";

const list: BreadcrumbValue = {
  label: "ParchmentList",
  icon: "whatshot",
};
const create: BreadcrumbValue = {
  label: "ParchmentCreate",
  icon: "whatshot",
};
const update: BreadcrumbValue = {
  label: "ParchmentUpdate",
  icon: "whatshot",
};
const show: BreadcrumbValue = {
  label: "ParchmentShow",
  icon: "whatshot",
};

export default [
  {
    name: list.label,
    path: "/parchments/",
    component: () => import("pages/parchment/PageList.vue"),
    meta: {
      breadcrumb: [list],
    },
  },
  {
    name: create.label,
    path: "/parchments/create",
    component: () => import("pages/parchment/PageCreate.vue"),
    meta: {
      breadcrumb: [{ ...list, to: { name: list.label } }, create],
    },
  },
  {
    name: update.label,
    path: "/parchments/edit/:id",
    component: () => import("pages/parchment/PageUpdate.vue"),
    meta: {
      breadcrumb: [{ ...list, to: { name: list.label } }, update],
    },
  },
  {
    name: show.label,
    path: "/parchments/show/:id",
    component: () => import("pages/parchment/PageShow.vue"),
    meta: {
      breadcrumb: [{ ...list, to: { name: list.label } }, show],
    },
  },
];

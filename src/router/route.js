import { createRouter, createWebHistory } from "vue-router";
import AuthLayout from "../layouts/AuthLayout.vue";
import Home from "../views/Home.vue";

const routes = [
  {
    path: "/",
    name: "authlayout",
    component: AuthLayout,
    children: [
      {
        path: "",
        name: "home",
        component: Home,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

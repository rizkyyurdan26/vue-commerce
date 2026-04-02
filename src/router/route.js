import { createRouter, createWebHistory } from "vue-router";
import AuthLayout from "../layouts/AuthLayout.vue";
import Home from "../views/Home.vue";
import CardDetail from "../components/card/CardDetail.vue";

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
      {
        path:"/product/:id",
        name: "top-product-detail",
        component: CardDetail
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

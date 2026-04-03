import { createRouter, createWebHistory } from "vue-router";
import AuthLayout from "../layouts/AuthLayout.vue";
import Home from "../views/Home.vue";
import CardDetail from "../components/card/CardDetail.vue";
import LoginView from "../views/LoginView.vue";
import { useAuthStore } from "../stores/auth";
import AdminView from "../views/AdminView.vue";

const routes = [
  // Login
  {
    path: "/login",
    name: "login",
    component: LoginView,
  },

  // Layout
  {
    path: "/",
    name: "authlayout",
    component: AuthLayout,
    children: [
      {
        path: "",
        name: "home",
        component: Home,
        // meta: { requiresAuth: ture}
      },
      {
        path: "/admin",
        name: "adminHome",
        component: AdminView,
        meta: { requiresAuth: true, role: "admin" },
      },
      {
        path: "product/:id",
        name: "top-product-detail",
        component: CardDetail,
        meta: { requiresAuth: true },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to) => {
  const auth = useAuthStore();

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return "/login";
  }

  if (to.meta.role && auth.user?.role !== to.meta.role) {
    return "/";
  }

  return true;
});
export default router;

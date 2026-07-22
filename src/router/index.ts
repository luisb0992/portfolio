import { nextTick } from "vue";
import { createRouter, createWebHistory } from "vue-router";

const supportsViewTransitions = (): boolean =>
  typeof document !== "undefined" &&
  "startViewTransition" in document &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("@/view/HomeView.vue"),
    },
    {
      path: "/proyecto/:slug",
      name: "project",
      component: () => import("@/view/ProjectDetailView.vue"),
      props: true,
    },
    {
      path: "/:pathMatch(.*)*",
      redirect: "/",
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth",
        top: 80,
      };
    }
    return { top: 0 };
  },
});

router.beforeResolve(async (to, from) => {
  if (!from.name || to.path === from.path || !supportsViewTransitions()) {
    return;
  }

  const startVT = document.startViewTransition!.bind(document);

  await new Promise<void>((resolve) => {
    startVT(async () => {
      resolve();
      await nextTick();
    });
  });
});

export default router;

import { loadRouteLanguage } from "../i18n/index.js";
import { createBrowserRouter } from "react-router-dom";

import RootRedirect from "../components/layout/RootRedirect.jsx";
import LanguageLayout from "../components/layout/LanguageLayout.jsx";
import InitialRouteFallback from "../components/layout/InitialRouteFallback.jsx";
import HomePage from "../pages/home/HomePage.jsx";
import DevelopmentSection from "../pages/DevelopmentSection.jsx";
import LocalizedNotFound from "../pages/errors/LocalizedNotFound.jsx";
import RouteRecovery from "../pages/errors/RouteRecovery.jsx";

import { SITE_PAGES } from "../data/navigation.js";
import { PRODUCT_CATALOGUE } from "../data/products.js";
import { getProductRoutePath } from "../data/productNavigation.js";

function asRouteComponent(module) {
  return { Component: module.default };
}

const loadExpertisePage = () =>
  import("../pages/expertise/ExpertisePage.jsx").then(asRouteComponent);

const loadSectorsPage = () =>
  import("../pages/sectors/SectorsPage.jsx").then(asRouteComponent);

const loadProductsPage = () =>
  import("../pages/products/ProductsPage.jsx").then(asRouteComponent);

const loadApproachPage = () =>
  import("../pages/approach/ApproachPage.jsx").then(asRouteComponent);

const loadAboutPage = () =>
  import("../pages/about/AboutPage.jsx").then(asRouteComponent);

const loadContactPage = () =>
  import("../pages/contact/ContactPage.jsx").then(asRouteComponent);

const PAGE_LOADERS = Object.freeze({
  expertise: loadExpertisePage,
  sectors: loadSectorsPage,
  products: loadProductsPage,
  approach: loadApproachPage,
  about: loadAboutPage,
  contact: loadContactPage,
});

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootRedirect />,
    errorElement: <RouteRecovery />,
  },
  {
    path: "/:language",
    loader: loadRouteLanguage,
    element: <LanguageLayout />,
    errorElement: <RouteRecovery />,
    hydrateFallbackElement: <InitialRouteFallback />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      ...SITE_PAGES
        .filter((page) => page.id !== "home")
        .map((page) => {
          const loadPage = PAGE_LOADERS[page.id];

          return {
            path: page.path,
            ...(loadPage
              ? { lazy: loadPage }
              : { element: <DevelopmentSection pageId={page.id} /> }),
          };
        }),
      ...PRODUCT_CATALOGUE.map((product) => ({
        path: getProductRoutePath(product.id),
        lazy: async () => {
          const { default: ProductOverviewPage } =
            await import("../pages/products/ProductOverviewPage.jsx");

          function ProductRoute() {
            return <ProductOverviewPage productId={product.id} />;
          }

          return { Component: ProductRoute };
        },
      })),
      {
        path: "*",
        element: <LocalizedNotFound />,
      },
    ],
  },
]);

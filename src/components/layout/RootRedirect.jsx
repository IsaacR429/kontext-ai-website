import {
  Navigate,
  useLocation,
} from "react-router-dom";

import {
  getLanguageHome,
  readPreferredLanguage,
} from "../../i18n/routing.js";

export default function RootRedirect() {
  const { search, hash } = useLocation();

  return (
    <Navigate
      to={{
        pathname: getLanguageHome(readPreferredLanguage()),
        search,
        hash,
      }}
      replace
    />
  );
}
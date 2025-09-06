import BusinessLayout from "@/components/layouts/BusinessLayout";

import { ReactElement } from "react";

export default function Layout({ children }: { children: ReactElement }) {
  return <BusinessLayout>{children}</BusinessLayout>;
}

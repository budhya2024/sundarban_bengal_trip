import Packages from "@/components/pages/PackagePages";
import { getPackages } from "../actions/package.actions";

export const revalidate = 300;

export default async function PackagesPage() {
  const { data } = await getPackages();

  return <Packages packages={data || []} />;
}

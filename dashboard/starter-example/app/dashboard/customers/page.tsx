// app/dashboard/customers/page.tsx
import { fetchFilteredCustomers } from '@/app/lib/data';
import CustomersTable from '@/app/ui/customers/table';
import { Metadata } from 'next';

// 🌟 Chapter 15: Nested Title Metadata
export const metadata: Metadata = {
  title: 'Customers',
};

export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';

  // 🔄 Fetch the customer data filtered by the search query
  const customers = await fetchFilteredCustomers(query);

  return (
    <main className="w-full">
      <CustomersTable customers={customers} />
    </main>
  );
}
import Link from "next/link";

// Inside your map loop:
<li key={c._id}>
  <Link href={`/customers/${c._id}`} className="text-blue-600 underline">
    {c.name}
  </Link>
</li>

export default function PageTitle({ title, about, children }: { title: string; about: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div><h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1><p className="mt-1 text-sm text-slate-600">{about}</p></div>
      {children}
    </div>
  );
}

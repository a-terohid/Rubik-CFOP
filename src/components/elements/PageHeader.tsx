const PageHeader = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="mb-10 text-center sm:mb-14">
    <h1 className="text-4xl font-bold tracking-tight lg:text-6xl">{title}</h1>
    <p className="mt-3 text-muted">{subtitle}</p>
  </div>
);

export default PageHeader;

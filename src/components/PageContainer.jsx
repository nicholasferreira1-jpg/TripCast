function PageContainer({ title, children }) {
  return (
    <main className="main-content">
      <div className="content-header">
        <h2>{title}</h2>
      </div>
      {children}
    </main>
  );
};

export default PageContainer;
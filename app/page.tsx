if (error) {
  return (
    <main style={{ padding: '40px', color: 'white', background: '#111' }}>
      <h1>Database connection error</h1>
      <p>{error.message}</p>
    </main>
  );
}

if (!data || data.length === 0) {
  return (
    <main style={{ padding: '40px', color: 'white', background: '#111' }}>
      <h1>No published tools returned</h1>
      <p>Supabase connected, but returned zero records.</p>
    </main>
  );
}

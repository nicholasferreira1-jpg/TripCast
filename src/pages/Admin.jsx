import PageContainer from "../components/PageContainer";

function Admin() {
  return (
    <PageContainer title="Admin Dashboard">
        <section>
            <h3>Featured Destinations</h3>
            <p>Admins will choose feature countries here.</p>
        </section>

        <section>
            <h3>Travel Tips</h3>
            <p>Admins will add or delete travel tips here.</p>
        </section> 
    </PageContainer>
  )
};

export default Admin;

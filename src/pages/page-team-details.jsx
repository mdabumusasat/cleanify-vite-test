import React from "react";
import Layout from '../layouts/Layout';
import PageTitle from "../section/PageTitle";
import TeamDetails from "../section/TeamDetails";

function TeamDetailsPage() {

    return (
        <>

        <div className="page-wrapper">
            <Layout HeaderStyle="three" FooterStyle="three">
                <PageTitle pageName="Team Details" />
                <TeamDetails />
            </Layout>
        </div>

        </>
    )
}
export default TeamDetailsPage
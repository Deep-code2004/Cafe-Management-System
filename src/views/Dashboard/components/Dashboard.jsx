// ** React Imports
import { Fragment, useContext } from 'react';
import Helmet from 'react-helmet';

// ** Reactstrap Imports
import { Row, Col } from 'reactstrap';

// ** Context
import { ThemeColors } from '@src/utility/context/ThemeColors';

// ** Demo Components
import CompanyTable from './CompanyTable';
import Earnings from '@src/views/ui-elements/cards/analytics/Earnings';
import StatsCard from '@src/views/ui-elements/cards/statistics/StatsCard';
import GoalOverview from '@src/views/ui-elements/cards/analytics/GoalOverview';
import RevenueReport from '@src/views/ui-elements/cards/analytics/RevenueReport';
import OrdersBarChart from '@src/views/ui-elements/cards/statistics/OrdersBarChart';
import ProfitLineChart from '@src/views/ui-elements/cards/statistics/ProfitLineChart';

// ** Styles
import '@styles/react/libs/charts/apex-charts.scss';
import '@styles/base/pages/dashboard-ecommerce.scss';

const Dashboard = () => {
    // ** Context
    const { colors } = useContext(ThemeColors);

    // ** vars
    const trackBgColor = '#e9ecef';

    return (
        <Fragment>
            <Helmet>
                <title>Dashboard - Admin</title>
            </Helmet>
            <div id="dashboard-ecommerce">
                <Row className="match-height">
                    {/* <Col xl="4" md="6" xs="12">
                        <CardMedal />
                    </Col> */}
                    <Col xl="8" md="6" xs="12">
                        <StatsCard cols={{ xl: '3', sm: '6' }} />
                    </Col>
                </Row>
                <Row className="match-height">
                    <Col lg="4" md="12">
                        <Row className="match-height">
                            <Col lg="6" md="3" xs="6">
                                <OrdersBarChart warning={colors.warning.main} />
                            </Col>
                            <Col lg="6" md="3" xs="6">
                                <ProfitLineChart info={colors.info.main} />
                            </Col>
                            <Col lg="12" md="6" xs="12">
                                <Earnings success={colors.success.main} />
                            </Col>
                        </Row>
                    </Col>
                    <Col lg="8" md="12">
                        <RevenueReport primary={colors.primary.main} warning={colors.warning.main} />
                    </Col>
                </Row>
                <Row className="match-height">
                    <Col lg="8" xs="12">
                        <CompanyTable />
                    </Col>
                    <Col lg="4" md="6" xs="12">
                        <GoalOverview success={colors.success.main} />
                    </Col>
                </Row>
            </div>
        </Fragment>
    );
};

export default Dashboard;

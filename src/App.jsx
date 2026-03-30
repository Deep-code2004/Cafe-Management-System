import React, { Suspense } from 'react';

// ** Router Import
import Router from './router/Router';

// AxiosInterceptor Import
import { AxiosInterceptor } from '@src/service/axios';

const App = () => {
    return (
        <Suspense fallback={null}>
            <AxiosInterceptor />
            <Router />
        </Suspense>
    );
};

export default App;

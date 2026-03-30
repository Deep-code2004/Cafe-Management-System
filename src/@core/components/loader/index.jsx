import React from 'react';

// theme config import
import themeConfig from '@configs/themeConfig';
import { handleImageError } from '@utils';
export const LoaderComponent = () => {
    return (
        <div className="loader-component">
            <div id="loader" className="fallback-spinner app-loader" style={{ display: 'none', width: '100vw' }}>
                {themeConfig.app.appLoader === undefined ||
                themeConfig.app.appLoader === null ||
                themeConfig.app.appLoader === '' ? null : (
                    <img className="fallback-logo" src={themeConfig.app.appLoader} height="60px" alt="logo" onError={handleImageError} />
                )}
                <div className="loading">
                    <div className="effect-1 effects"></div>
                    <div className="effect-2 effects"></div>
                    <div className="effect-3 effects"></div>
                </div>
            </div>
        </div>
    );
};

var pendingRequest = 0;
const showLoader = (loading) => {
    const loader = document.getElementById('loader');
    if (loader) {
        if (loading === true) {
            pendingRequest++;
            loader.classList.add('d-flex');
        } else {
            pendingRequest--;
            if (pendingRequest <= 0) {
                loader.classList.remove('d-flex');
            }
        }
    }
};

export const forceHideLoader = () => {
    const loader = document.getElementById('loader');
    if (loader) {
        pendingRequest = 0;
        loader.classList.remove('d-flex');
    }
};

export default showLoader;

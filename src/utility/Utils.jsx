import { DefaultRoute, PasswordChangeRoute } from '../router/routes';

// Auth config import
import authConfig from '@src/auth/config.js';

import CryptoJS from 'crypto-js';

// secure ls
import { secureGet } from '@src/service/secureLs';
// excel to export
import { exportDataGrid } from 'devextreme/excel_exporter';
import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver';

// ** DataGrid
import React from 'react';
import { Column } from 'devextreme-react/data-grid';

// ** Service Constant Import
import '../@core/scss/core.scss';
import enums from './enums';
import DefaultAvatar from '@src/assets/images/broken-image.svg';
import { toast } from 'react-toastify';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import debounce from 'lodash/debounce';

// ** Checks if an object is empty (returns boolean)
export const isObjEmpty = (obj) => Object.keys(obj).length === 0;

// ** Returns K format from a number
export const kFormatter = (num) => (num > 999 ? `${(num / 1000).toFixed(1)}k` : num);

// ** Converts HTML to string
export const htmlToString = (html) => html.replace(/<\/?[^>]+(>|$)/g, '');

// ** Checks if the passed date is today
const isToday = (date) => {
    const today = new Date();
    return (
        /* eslint-disable operator-linebreak */
        date.getDate() === today.getDate() && date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear()
        /* eslint-enable */
    );
};

/**
 ** Format and return date in Humanize format
 ** Intl docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/format
 ** Intl Constructor: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat
 * @param {String} value date to format
 * @param {Object} formatting Intl object to format with
 */
export const formatDate = (value, formatting = { month: 'short', day: 'numeric', year: 'numeric' }) => {
    if (!value) return value;
    return new Intl.DateTimeFormat('en-US', formatting).format(new Date(value));
};

// ** Returns short month of passed date
export const formatDateToMonthShort = (value, toTimeForCurrentDay = true) => {
    const date = new Date(value);
    let formatting = { month: 'short', day: 'numeric' };

    if (toTimeForCurrentDay && isToday(date)) {
        formatting = { hour: 'numeric', minute: 'numeric' };
    }

    return new Intl.DateTimeFormat('en-US', formatting).format(new Date(value));
};

/**
 ** Return if user is logged in
 ** This is completely up to you and how you want to store the token in your frontend application
 *  ? e.g. If you are using cookies to store the application please update this function
 */
export const isUserLoggedIn = () => {
    if (localStorage.getItem(authConfig.storageUserDataKeyName) && localStorage.getItem(authConfig.storageTokenKeyName)) {
        return true;
    }
    return false;
};
// export const getUserData = () => JSON.parse(localStorage.getItem(authConfig.storageUserDataKeyName));
export const getUserData = () => secureGet(authConfig.storageUserDataKeyName);

export const getPasswordChangeRoute = () => {
    return PasswordChangeRoute;
};

// ** React Select Theme Colors
export const selectThemeColors = (theme) => ({
    ...theme,
    colors: {
        ...theme.colors,
        primary25: '#ec66711a', // for option hover bg-color
        primary: '#0e4d90', // for selected option bg-color
        neutral10: '#0e4d90', // for tags bg-color
        neutral20: '#ededed', // for input border-color
        neutral30: '#ededed' // for input hover border-color
    }
});

export const ExcelExport = (event, fileName = 'Data') => {
    const component = event.component;
    const selectedRows = component.getSelectedRowsData();

    if (event.selectedRowsOnly && selectedRows.length === 0) {
        toast.warning('Please select at least one row.');
        event.cancel = true;
        return;
    }
    if (!fileName || fileName.length === 0) fileName = 'Data';
    const workbook = new Workbook();
    const worksheet = workbook.addWorksheet('Main Sheet');

    exportDataGrid({
        component: event.component,
        worksheet,
        autoFilterEnabled: true
    }).then(() => {
        workbook.xlsx.writeBuffer().then((buffer) => {
            saveAs(new Blob([buffer], { type: 'application/octet-stream' }), `${fileName}.xlsx`);
        });
    });
    event.cancel = true;
};

const secretKey = 'BASE_PROJECT_SECRET_KEY';

/**
 * Encrypts data using AES encryption.
 * @param {Object} data - Data to be encrypted.
 * @returns {string} - Encrypted data as a base64 encoded string.
 */
export const encryptData = (data) => {
    const encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), secretKey).toString();
    return encrypted;
};

/**
 * Decrypts data using AES encryption.
 * @param {string} encryptedData - Encrypted data as a base64 encoded string.
 * @returns {Object} - Decrypted data.
 */

export const decryptData = (encryptedData) => {
    const bytes = CryptoJS.AES.decrypt(encryptedData, secretKey);
    const decrypted = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
    return decrypted;
    /**
     * Generate initials from a full name, considering only the first space.
     * @param {string} fullName - The full name consisting of first and last names.
     * @returns {string} - The initials of the full name.
     */
};
export const userNameInitials = (fullName) => {
    if (!fullName) {
        return; // or some default value, e.g. 'NA'
    }
    const [firstName, lastName] = fullName?.split(/\s+/, 2);
    const getInitials = (name) => {
        return name ? name.charAt(0).toUpperCase() : '';
    };
    return `${getInitials(firstName)}${getInitials(lastName)}`;
};

export const truncateTitle = (title, maxLength) => {
    if (!title) return '-';
    return title.length > maxLength ? `${title.substring(0, maxLength)}...` : title;
};

export const isNotEmpty = (value) => value !== undefined && value !== null && value !== '';

// Function to create common columns based on flags
export const CommonGridColumns = (flags = { createdAt: true, createdBy: true, updatedAt: true, updatedBy: true }) => {
    return [
        flags.createdAt && (
            <Column
                key="createdAt" // Use a unique key for each column
                dataField="createdAt"
                caption="Created At"
                dataType="date"
                format="dd/MM/yyyy HH:mm:ss"
            />
        ),

        flags.createdBy && (
            <Column
                key="createdBy"
                dataField="CreatedByUser.fullName"
                caption="Created By"
                dataType="string"
                cellRender={(cellData) => {
                    const user = cellData.data;

                    if (!user.CreatedByUser) {
                        return null;
                    }

                    const imageUrl = user.CreatedByUser.profileImage ? user.CreatedByUser.profileImage?.location : null;

                    return (
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            {imageUrl ? (
                                <img
                                    src={imageUrl}
                                    // alt={user.fullName}
                                    className="common-grid-column-image"
                                    onError={handleImageError}
                                />
                            ) : (
                                <div className="common-grid-column-no-image text-primary">
                                    {user.CreatedByUser?.firstName?.[0]?.toUpperCase() || ''}
                                    {user.CreatedByUser?.lastName?.[0]?.toUpperCase() || ''}
                                </div>
                            )}

                            <span>{user.CreatedByUser?.fullName}</span>
                        </div>
                    );
                }}
            />
        ),

        flags.updatedAt && (
            <Column key="updatedAt" dataField="updatedAt" caption="Updated At" dataType="date" format="dd/MM/yyyy HH:mm:ss" />
        ),

        flags.updatedBy && (
            <Column
                key="updatedBy"
                dataField="UpdatedByUser.fullName"
                caption="Updated By"
                dataType="string"
                cellRender={(cellData) => {
                    const user = cellData.data;

                    if (!user.UpdatedByUser) {
                        return null;
                    }

                    const imageUrl = user.UpdatedByUser.profileImage ? user.UpdatedByUser.profileImage?.location : null;

                    return (
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            {imageUrl ? (
                                <img
                                    src={imageUrl}
                                    // alt={user.fullName}
                                    className="common-grid-column-image"
                                    onError={handleImageError}
                                />
                            ) : (
                                <div className="common-grid-column-no-image text-primary">
                                    {user.UpdatedByUser?.firstName?.[0]?.toUpperCase() || ''}
                                    {user.UpdatedByUser?.lastName?.[0]?.toUpperCase() || ''}
                                </div>
                            )}

                            <span>{user.UpdatedByUser?.fullName}</span>
                        </div>
                    );
                }}
            />
        )
    ].filter(Boolean); // Filters out columns with a `false` flag
};

// Handle image on error
export const handleImageError = (event) => {
    event.target.src = DefaultAvatar;
};

export const parsePhoneNumber = (fullPhoneNumber) => {
    fullPhoneNumber = String(fullPhoneNumber);
    const phoneNumber = parsePhoneNumberFromString(`+${fullPhoneNumber}`);

    if (phoneNumber) {
        return `+${phoneNumber.countryCallingCode} ${phoneNumber.nationalNumber}`;
    } else {
        return '';
    }
};

export const nameInitials = (name) => {
    return name?.charAt(0) + name?.split(' ').slice(-1).toString().charAt(0);
};

export const renderNoDataFound = ({ img }) => {
    return (
        <div className="text-center">
            <div className="d-flex justify-content-center align-items-center mb-0 mt-3">
                <img src={img} alt="" />
            </div>
            <div className="d-flex justify-content-center align-items-center">
                <h4 className="mb-0">No Orders in the room !!</h4>
            </div>
        </div>
    );
};

export const highlightText = (text, searchTerm) => {
    if (!searchTerm || !text) return text;

    const strText = String(text);
    const regex = new RegExp(`(${searchTerm})`, 'gi');

    return strText.split(regex).map((part, index) =>
        part.toLowerCase() === searchTerm.toLowerCase() ? (
            <mark key={index} style={{ backgroundColor: 'yellow', color: 'inherit', padding: 0 }}>
                {part}
            </mark>
        ) : (
            part
        )
    );
};
export const loadOptions = (fetchFunction, dispatch, pageSize = 10, extraParams = {}, debounceTime = 500) => {
    const debouncedFetcher = debounce(async (searchQuery, page, resolve) => {
        const updatedParams = Object.fromEntries(
            Object.entries(extraParams).filter(([key, value]) => value !== undefined && value !== null)
        );

        const data = {
            ...(searchQuery && { search: searchQuery }),
            skip: page ? (page - 1) * pageSize : 0,
            take: pageSize,
            ...updatedParams
        };

        try {
            const response = await dispatch(fetchFunction(data)).unwrap();
            resolve({
                options: response?.data || [],
                hasMore: Math.ceil(response?.total / pageSize) > page,
                additional: {
                    page: page + 1
                }
            });
        } catch (err) {
            resolve({ options: [] });
        }
    }, debounceTime);

    return async (searchQuery, loadedOptions, { page }) => {
        return new Promise((resolve) => {
            return debouncedFetcher(searchQuery, page, resolve);
        });
    };
};

export default {
    ApiStatusCode: {
        OK: 200,
        NotModified: 304,
        BadRequest: 400,
        Unauthorized: 401,
        NotFound: 404,
        Forbidden: 403,
        NotAcceptable: 406,
        Conflict: 409,
        InternalServerError: 500
    },
    // reverse Enum
    OrderPaymentStatus: {
        0: 'Unpaid',
        1: 'Pending',
        2: 'Paid',
        3: 'Failed'
    },

    // reverse Enum
    ServiceType: {
        0: 'Regular',
        1: 'Express'
    },

    AcceptRejectOrder: {
        AcceptRegularOrder: '1',
        AcceptInStoreOrder: '2',
        RejectOrder: '3'
    },

    // CustomerOrderStatus: {
    //     Pending: '0',
    //     Cancelled: '1',
    //     Accepted: '2',
    //     Rejected: '3',
    //     Pickup: '4',
    //     InProgress: '5',
    //     RequestFromDelivery: '6',
    //     DeliveryRequestAccepted: '7',
    //     DeliveryRequestRejected: '8',
    //     Delivered: '9',
    //     ReadyFromService: '10',
    //     OutForDelivery: '11',
    //     PreTreatment: '12',
    //     StainRemoval: '13',
    //     LaundryService: '14',
    //     QualityCheck1: '15',
    //     PressingAndFinishing: '16',
    //     QualityCheck2: '17',
    //     Packing: '18',
    //     FinalInspectionAndDispatch: '19',
    //     InspectionAndDiagnosis: '20'
    // },

    VendorRoomStatus: {
        InspectionAndDiagnosis: 1,
        PreTreatment: 2,
        StainRemoval: 3,
        LaundryService: 4,
        QualityCheck1: 5,
        PressingAndFinishing: 6,
        QualityCheck2: 7,
        Packing: 8,
        FinalInspectionAndDispatch: 9,
        DispatchOrder: 10,
        NoPermissionPage: 11
    },

    VendorStatus: {
        Pending: 1,
        Processing: 2,
        Approved: 3,
        Rejected: 4,
        Blocked: 5,
        Deleted: 6
    },

    InProgressStatus: {
        None: 0,
        MarkProcessing: 1,
        Ready: 2
    },

    ReadStatus: {
        unRead: '0',
        Read: '1'
    },
    CustomerOrderStatus: {
        Pending: '3dc46652-19fb-4979-ba16-0e7ac3e3c515',
        Accepted: '4cffb93a-b7ae-4dfc-85c4-d623a3bbd0b6',
        Rejected: '71045deb-2817-4c10-95a8-9b26443ed618',
        Canceled: '91cde2ee-f974-4460-bc48-09ff25267620',
        PendingPickup: '0f90d372-431a-4f52-baac-bc7e4cff704f',
        CollectOrder: '4e68e719-3bf1-4f48-8dc8-38921a984f8a',
        Processing: '165cd287-ee08-4aff-a77f-92544c4dbba4',
        ReadyFromService: 'bfce93a8-14d6-43d9-a44d-d4b84c097aff',
        RequestForDelivery: 'de834737-ecdd-4d32-aa89-ba4071939b94',
        DeliveryReschedule: '020d1c79-b39a-4bef-a781-66e1e8308b22',
        DeliveryAccepted: '6da59381-932a-4980-8451-caadf3c52f06',
        ReadyToDispatch: '9dbcaae0-f95c-4319-805d-4c6e51396441',
        OutForDelivery: '8496dd16-283f-4a37-9fa9-87f70445bce9',
        Delivered: 'bea59dde-873b-4267-97fe-a0a61fa1be97',
        PickupFailed: 'bb987b0c-649a-46ca-acee-a24f73d61bba',
        PickupReschedule: '3b52e7ef-cd81-4422-8435-d74b34e7343e',
        StartPickup: 'afa72965-7a4c-4c41-9a71-af708c974201',
        PaymentReceived: '57bbaa1f-2b44-4a7d-9bd3-6caaa969e826',
        Created: '03bbdfa5-0273-4115-80a9-0e481a140e00',
        PaymentFailed: '53510ff1-72e5-44b5-82b1-1c931789f34c',
        Updated: '80c2e6b0-ffe2-4c9e-a43b-5285ba554a38'
    },
    OrderItemState: {
        InspectionDiagnosis: 1,
        PreTreatment: 2,
        StainRemoval: 3,
        Service: 4,
        QualityCheck1: 5,
        PressingFinishing: 6,
        QualityCheck2: 7,
        Packing: 8,
        FinalInspection: 9,
        Ready: 10
    },
    OrderItemStatus: {
        Pending: 1,
        Accepted: 2,
        Rejected: 3,
        Processing: 4,
        Ready: 5,
        Dispatched: 6,
        OutForDelivery: 7,
        Delivered: 8
    },
    OrderDeliveryStatus: {
        ReadyForDelivery: 1,
        RequestForDelivery: 2,
        DeliveryReschedule: 3,
        DeliveryAccepted: 4,
        PickedUp: 5,
        OutForDelivery: 6,
        Delivered: 7,
        DeliveryAttemptFailed: 8,
        DeliveryAttemptReschedule: 9
    },
    OrderType: {
        Regular: 1,
        InStore: 2,
        CustomRegularOrder: 3,
        CustomInStoreOrder: 4,
        KgOrder: 5,
        KgInStoreOrder: 6,
        MarketPlaceOrder: 7
    },
    QuotationStatus: {
        Pending: 1,
        Sent: 2,
        Resent: 3,
        Accepted: 4,
        Rejected: 5
    },
    OrderDeliveryRescheduleType: {
        Vendor: 1,
        Customer: 2
    },
    VendorStaffPermissions: {
        InspectionDiagnosis: 1,
        PreTreatment: 2,
        StainRemoval: 3,
        Service: 4,
        QualityCheck1: 5,
        PressingFinishing: 6,
        QualityCheck2: 7,
        Packing: 8,
        FinalInspection: 9,
        Dispatch: 10,
        OrderAcceptOrReject: 11,
        PickOrCollectOrder: 12
    },
    PaymentMode: {
        Razorpay: 1,
        COD: 2,
        FOC: 3
    },
    OrderAttachmentEntryType: {
        Pickup: 1,
        Delivery: 2,
        Acknowledgement: 3,
        Rejection: 4,
        Weight: 5
    },
    DefaultRoles: {
        BusinessOwner: '1d254c83-d67b-4bec-a5fc-e70f5e03e591',
        Manager: '45149acc-b181-4a14-aae5-f3e8d6c27626',
        Staff: 'bab493e1-0d15-4e30-98a5-63947d0b8975'
    },
    OrderRejectType: {
        Vendor: 1,
        Rider: 2
    },
    DiscountCategory: {
        FullCredit: 1,
        PartialCredit: 2,
        NoCredit: 3,
        VendorDiscount: 4
    },
    RecycleOrderStatus: {
        Created: '84117c75-4133-4982-a4b7-be21d668959f',
        RiderAllocated: '293d5964-3b7e-4f31-9ad3-26879ea8b972',
        PendingPickup: '3a38e7a8-92db-45ce-b7ff-ccfb9ed5519b',
        ValidatedAndPickedUp: 'ba4d4a0a-99d3-4f84-95e3-73fb2df5cd21',
        CollectedAtLaundry: 'cc825471-164a-4d68-a251-244e79f901db',
        UnderSegregation: '443a6cf3-a402-4228-9edd-6c7397e7591f',
        OrderSegregated: '2231869e-baba-4137-87ba-3ee00e1c27e2',
        Rejected: 'b17461a5-3411-41cf-9a94-704beb6f7dfd',

        // Not Use In Order Or Bin
        BinCreated: 'b2702af8-f9ce-411e-968d-e66d17ce0243',
        ReadyToDispatch: '378d5f74-4f02-4d7b-99e6-5b63a750a906',
        AwaitingLogistic: 'b5772381-65be-4bc0-b315-1ee79f16b886',
        CollectedByLogistic: 'e04539ec-0dc1-4993-831a-6f7c04e9e17c',
        ReachedAtWarehouse: '41675953-35c5-4ecd-b19f-e707ede13776',
        InwardAwaitingRecyclerDispatch: '62f224d7-c64b-4f63-81cc-f6d73cd862b8'
    },
    New: {
        Created: '84117c75-4133-4982-a4b7-be21d668959f',
        RiderAllocated: '293d5964-3b7e-4f31-9ad3-26879ea8b972',
        PendingPickup: '3a38e7a8-92db-45ce-b7ff-ccfb9ed5519b',
        ValidatedAndPickedUp: 'ba4d4a0a-99d3-4f84-95e3-73fb2df5cd21'
    },
    UnderSegregation: {
        CollectedAtLaundry: 'cc825471-164a-4d68-a251-244e79f901db',
        UnderSegregation: '443a6cf3-a402-4228-9edd-6c7397e7591f'
    },
    Segregated: {
        OrderSegregated: '2231869e-baba-4137-87ba-3ee00e1c27e2'
    },
    BasketSubType: {
        Regular: 1,
        Express: 2,
        Combo: 3,
        Qupid: 4
    },
    AddonRequestStatus: {
        Requested: 1,
        Accepted: 2,
        Rejected: 3
    }
};

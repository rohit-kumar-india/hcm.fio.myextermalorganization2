sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'hcm.fio.myexternalorganization2',
            componentId: 'Root99List',
            contextPath: '/Root99'
        },
        CustomPageDefinitions
    );
});
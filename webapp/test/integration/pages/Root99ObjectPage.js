sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'hcm.fio.myexternalorganization2',
            componentId: 'Root99ObjectPage',
            contextPath: '/Root99'
        },
        CustomPageDefinitions
    );
});
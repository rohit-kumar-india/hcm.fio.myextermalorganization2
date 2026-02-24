sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"hcm/fio/myexternalorganization2/test/integration/pages/Root99List",
	"hcm/fio/myexternalorganization2/test/integration/pages/Root99ObjectPage"
], function (JourneyRunner, Root99List, Root99ObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('hcm/fio/myexternalorganization2') + '/test/flp.html#app-preview',
        pages: {
			onTheRoot99List: Root99List,
			onTheRoot99ObjectPage: Root99ObjectPage
        },
        async: true
    });

    return runner;
});


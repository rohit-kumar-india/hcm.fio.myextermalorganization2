sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheRoot99List.iSeeThisPage();
            Then.onTheRoot99List.onTable().iCheckColumns(2, {"HCMPersonnelNumber":{"header":"Personnel Number"},"HCMIsMainPersonWorkAgreement":{"header":"TRUE"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheRoot99List.onFilterBar().iExecuteSearch();
            
            Then.onTheRoot99List.onTable().iCheckRows();

            When.onTheRoot99List.onTable().iPressRow(0);
            Then.onTheRoot99ObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});